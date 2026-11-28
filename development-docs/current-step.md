# Current step

**Active step:** none — step 4 (consent and expiry for `POST /api/stripe-checkout`) is closed in `steps-done/4.md`.

**Last change:** `stripe-checkout` takes `consent { text }` and `expiresInMinutes`; samples pass; not deployed.

**Next action:** the owner enters the Stripe sandbox keys and sets a terms of service URL in Stripe's public details; then a TEST-mode call with `consent` and `expiresInMinutes: 30`.

**Queue:** empty.

## The person's latest decisions (verbatim)

- The core's main agent, 2026-11-28: «Add to your door POST /api/stripe-checkout two optional fields and pass them to Stripe: consent: { text } … and expiresInMinutes (30 for the store) → the session's expiry. … prebuild RC=0, commit, do NOT deploy.»

- «Build process: build the capability «list the Stripe products and prices of the node's account» (need need-20261024-a25953) as a door with npm run door:add, so that your A2A card names it; code and card only — no design or text work in this session; commit; then npm run reply-core -- "need need-20261024-a25953: door <METHOD> <path>, skill <skill id>"».
