// Samples of the door stripe-checkout (`npm run test:stripe-checkout`): exit code 1 on any miss. No network: a fake Stripe client.
import { handle } from './stripe-checkout.mjs'

let failures = 0
const check = (label, ok, got) => { if (!ok) failures++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${ok ? '' : `\n     got ${JSON.stringify(got)}`}`) }
const good = { element: 'shop', reference: 'order-7', amount: 1500, currency: 'usd', description: 'One lesson', successUrl: 'https://shop.example/paid', cancelUrl: 'https://shop.example/cart' }

// 869: keys are read live from ELEMENT_DIR/.env.local — point it at an empty folder, or a real key of this element would answer.
process.env.ELEMENT_DIR = (await import('node:fs')).mkdtempSync((await import('node:path')).join((await import('node:os')).tmpdir(), 'no-env-'))
delete process.env.STRIPE_SECRET_KEY
let r = await handle(good)
check('no keys → 503 no_stripe_keys', r.status === 503 && r.body.error === 'no_stripe_keys', r)
r = await handle({ ...good, element: 'Shop!' })
check('bad element → 400', r.status === 400 && r.body.error === 'bad_element', r)
r = await handle({ ...good, amount: 12.5 })
check('amount not an integer → 400', r.status === 400 && r.body.error === 'bad_amount', r)
r = await handle({ ...good, currency: 'dollars' })
check('bad currency → 400', r.status === 400 && r.body.error === 'bad_currency', r)
r = await handle({ ...good, successUrl: 'paid' })
check('relative success url → 400', r.status === 400 && r.body.error === 'bad_urls', r)
r = await handle({ ...good, priceId: 'gold' })
check('bad price id → 400', r.status === 400 && r.body.error === 'bad_price', r)

let seen = null
const fake = { checkout: { sessions: { create: async (p) => { seen = p; return { id: 'cs_test_abc', url: 'https://checkout.stripe.com/c/pay/cs_test_abc' } } } } }
r = await handle(good, { stripe: fake })
check('fake Stripe → 200 { id, url }', r.status === 200 && r.body.id === 'cs_test_abc' && r.body.url.startsWith('https://checkout.stripe.com/'), r)
check('metadata names the element and the reference, on the session and the payment',
  seen?.metadata?.element === 'shop' && seen?.metadata?.reference === 'order-7' && seen?.payment_intent_data?.metadata?.reference === 'order-7', seen)
check('one line item of 1500 usd «One lesson»', seen?.line_items?.[0]?.price_data?.unit_amount === 1500 && seen.line_items[0].price_data.currency === 'usd', seen)
r = await handle({ ...good, priceId: 'price_123' }, { stripe: fake })
check('a price id → the line item is that price', r.status === 200 && seen?.line_items?.[0]?.price === 'price_123', seen)
check('no consent, no expiry → neither is sent', !('consent_collection' in seen) && !('custom_text' in seen) && !('expires_at' in seen), seen)
r = await handle({ ...good, consent: { text: 'Delivered at once; no refund unless the law requires it.' }, expiresInMinutes: 30 }, { stripe: fake, now: () => 1_000_000_000_000 })
check('consent → terms of service required + its text', r.status === 200 && seen?.consent_collection?.terms_of_service === 'required' && /no refund/.test(seen?.custom_text?.terms_of_service_acceptance?.message ?? ''), seen)
check('30 minutes → expires_at = now + 30 min + 60 s slack', seen?.expires_at === 1_000_000_000 + 1800 + 60, seen)
r = await handle({ ...good, expiresInMinutes: 120 }, { stripe: fake, now: () => 1_000_000_000_000 })
check('120 minutes → expires_at = now + 2 h exactly', seen?.expires_at === 1_000_000_000 + 7200, seen)
r = await handle({ ...good, expiresInMinutes: 29 }, { stripe: fake })
check('29 minutes → 400 bad_expiry', r.status === 400 && r.body.error === 'bad_expiry', r)
r = await handle({ ...good, expiresInMinutes: 1441 }, { stripe: fake })
check('1441 minutes → 400 bad_expiry', r.status === 400 && r.body.error === 'bad_expiry', r)
r = await handle({ ...good, consent: { text: '' } }, { stripe: fake })
check('empty consent text → 400 bad_consent', r.status === 400 && r.body.error === 'bad_consent', r)
r = await handle({ ...good, consent: { text: 'x'.repeat(1201) } }, { stripe: fake })
check('consent text over 1200 → 400 bad_consent', r.status === 400 && r.body.error === 'bad_consent', r)
const refusing = { checkout: { sessions: { create: async () => { throw Object.assign(new Error('Invalid API Key provided'), { statusCode: 401 }) } } } }
r = await handle(good, { stripe: refusing })
check('Stripe refuses → 502 with its reason', r.status === 502 && r.body.error === 'stripe_refused' && /Invalid API Key/.test(r.body.reason), r)

if (failures) { console.error(`===TEST_STRIPE_CHECKOUT_FAILED=== ${failures}`); process.exit(1) }
console.log('===TEST_STRIPE_CHECKOUT_OK===')
