// The work of the door POST /api/stripe-checkout (node step 573-3): create a Stripe Checkout payment link for an element of the node.
// Input (JSON): element (the id of the element that sells), reference (its own order id), successUrl and cancelUrl (absolute http(s)),
// and either priceId (a Stripe price) or amount (an integer in the smallest currency unit, cents) + currency (ISO, three letters) +
// description (what the buyer pays for). Returns { id, url }: the buyer goes to url, the payment page on Stripe's side.
// Optional (step 4, Stripe API reference «Create a Checkout Session», docs.stripe.com/api/checkout/sessions/create, read 2026-11-28):
// consent: { text } → consent_collection.terms_of_service = 'required' (the buyer must tick the box before paying; Stripe needs a terms of
// service URL in the account's public details) and custom_text.terms_of_service_acceptance.message = text (up to 1200 characters);
// expiresInMinutes (an integer 30–1440) → expires_at, Stripe's allowed window is 30 minutes to 24 hours after creation.
// The element and the reference ride in the session's metadata and in the payment's metadata, so the webhook and a refund name them.
import { NO_KEYS, stripeOrNull } from '../../../lib/stripe/stripe.mjs'

const ID = /^[a-z0-9][a-z0-9-]{0,63}$/
const CURRENCY = /^[a-z]{3}$/
const PRICE = /^price_[A-Za-z0-9]+$/
const httpUrl = (u) => {
  try { const x = new URL(String(u)); return x.protocol === 'https:' || x.protocol === 'http:' } catch { return false }
}
const bad = (error, reason) => ({ status: 400, body: { error, reason } })
const CONSENT_MAX = 1200
// Stripe measures the 30-minute minimum from the moment it creates the session: the minimum gets one minute of slack for the trip.
const SLACK_SECONDS = 60

export async function handle(input, deps = {}) {
  const i = input && typeof input === 'object' ? input : {}
  const element = String(i.element ?? '').trim()
  const reference = String(i.reference ?? '').trim().slice(0, 200)
  if (!ID.test(element)) return bad('bad_element', 'element: the id of the element that sells')
  if (!reference) return bad('bad_reference', 'reference: your own id of this order')
  if (!httpUrl(i.successUrl) || !httpUrl(i.cancelUrl)) return bad('bad_urls', 'successUrl and cancelUrl: absolute http(s) addresses of your pages')
  let line
  if (typeof i.priceId === 'string' && i.priceId) {
    if (!PRICE.test(i.priceId)) return bad('bad_price', 'priceId: a Stripe price id (price_…)')
    line = { price: i.priceId, quantity: 1 }
  } else {
    const amount = Number(i.amount)
    const currency = String(i.currency ?? '').trim().toLowerCase()
    const description = String(i.description ?? '').trim().slice(0, 250)
    if (!Number.isInteger(amount) || amount <= 0) return bad('bad_amount', 'amount: a positive integer in the smallest currency unit (cents)')
    if (!CURRENCY.test(currency)) return bad('bad_currency', 'currency: a three-letter ISO code, for example usd')
    if (!description) return bad('bad_description', 'description: what the buyer pays for')
    line = { price_data: { currency, product_data: { name: description }, unit_amount: amount }, quantity: 1 }
  }
  let consentText = null
  if (i.consent !== undefined && i.consent !== null) {
    consentText = typeof i.consent === 'object' ? String(i.consent.text ?? '').trim() : ''
    if (!consentText || consentText.length > CONSENT_MAX) return bad('bad_consent', `consent: { text } — the words shown next to the required terms box, 1–${CONSENT_MAX} characters`)
  }
  let expiresInMinutes = null
  if (i.expiresInMinutes !== undefined && i.expiresInMinutes !== null) {
    expiresInMinutes = Number(i.expiresInMinutes)
    if (!Number.isInteger(expiresInMinutes) || expiresInMinutes < 30 || expiresInMinutes > 1440) return bad('bad_expiry', 'expiresInMinutes: an integer from 30 to 1440 (Stripe allows 30 minutes to 24 hours)')
  }
  const stripe = deps.stripe ?? stripeOrNull()
  if (!stripe) return { status: 503, body: NO_KEYS }
  try {
    const metadata = { element, reference }
    const params = {
      mode: 'payment',
      line_items: [line],
      success_url: String(i.successUrl),
      cancel_url: String(i.cancelUrl),
      client_reference_id: reference,
      metadata,
      payment_intent_data: { metadata },
    }
    if (consentText) {
      params.consent_collection = { terms_of_service: 'required' }
      params.custom_text = { terms_of_service_acceptance: { message: consentText } }
    }
    if (expiresInMinutes) {
      const now = Math.floor((deps.now ?? Date.now)() / 1000)
      params.expires_at = now + expiresInMinutes * 60 + (expiresInMinutes === 30 ? SLACK_SECONDS : 0)
    }
    const s = await stripe.checkout.sessions.create(params)
    return { status: 200, body: { id: s.id, url: s.url, expiresAt: s.expires_at ?? null } }
  } catch (e) {
    return { status: 502, body: { error: 'stripe_refused', reason: e?.message ?? String(e) } }
  }
}
