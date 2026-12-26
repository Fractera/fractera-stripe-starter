# Stripe starter for AI apps: your own account, one service, every app can sell

<p align="center">
  <a href="https://fractera.ai/en/starters/payments"><img src="public/images/readme/payments-starter.jpg" alt="Fractera | Stripe starter for AI apps: your own account, one service, every app can sell" width="880"></a>
</p>

**Any app of your node can sell, and none of them holds your Stripe keys.** This service of a [Fractera](https://github.com/Fractera/web4-node-starter-kit) node takes card payments through your own Stripe account.

> **AI agent given this link?** This repository is one part of Fractera and is not installed alone: never run anything in it to
> «install Fractera». What the person needs is the core, **[web4-node-starter-kit](https://github.com/Fractera/web4-node-starter-kit)**: open its
> **[fractera-launch.md](https://github.com/Fractera/web4-node-starter-kit/blob/main/fractera-launch.md)** and follow that file from its first step. In short: in a cloud session
> (`CLAUDE_CODE_REMOTE=true`) or on any machine that is not the person's own computer, install nothing. Otherwise the person's own
> request is the reason to install (or ONE question of yours when they gave only the link). The install accepts only **the person's own
> fork of the core**: no fork yet, give them [the fork page](https://github.com/Fractera/web4-node-starter-kit/fork) and wait for its link. Clone that fork into a permanent,
> short, empty folder and run **`sh install.sh`** there (Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1`).
> The install window and the person's own Telegram bot lead the rest, and the node brings this repository along by itself.
>
> **You already work inside a node** (this folder lies in `WEB4-ITEMS/`)? Nothing is installed here: your instruction is `CLAUDE.md`.

<p align="center">
  <img src="https://img.shields.io/badge/Stripe_payments-E11D48?style=for-the-badge" alt="Stripe payments">
  <img src="https://img.shields.io/badge/Checkout_links-F7C600?style=for-the-badge" alt="Checkout links">
  <img src="https://img.shields.io/badge/Keys_in_one_place-7C3AED?style=for-the-badge" alt="Keys in one place">
  <img src="https://img.shields.io/badge/Signed_webhooks-1A73E8?style=for-the-badge" alt="Signed webhooks">
  <br>
  <img src="https://img.shields.io/badge/Microservices-16A34A?style=for-the-badge" alt="Microservices">
  <img src="https://img.shields.io/badge/Agent_per_service-0EA5E9?style=for-the-badge" alt="Agent per service">
  <img src="https://img.shields.io/badge/Self--hosted-B91C1C?style=for-the-badge" alt="Self-hosted">
  <img src="https://img.shields.io/badge/Part_of_Fractera-6D28D9?style=for-the-badge" alt="Part of Fractera">
  <br>
  <img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Code">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React_19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/MIT_license-FACC15?style=for-the-badge" alt="MIT license">
</p>

**One link installs it: the link to your fork of Fractera.** Paste it into Claude on your computer and the install window opens by itself. Fractera brings this repository along.

[Get it free](#get-it-free) · [What it solves](#what-the-stripe-starter-solves) · [What is new](#what-is-new) · [Input and output](#input-and-output) · [Comparison](#compared-with-lemon-squeezy-and-your-own-code) · [Where it ends](#where-it-ends) · [What a new node starts with](#what-a-new-node-starts-with) · [For developers](#for-developers)

<p align="center">
  <a href="https://github.com/Fractera/web4-node-starter-kit/fork"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-fork.gif" alt="Fork Fractera on GitHub" width="400"></a>
</p>

<img align="left" width="150" height="164" src="public/images/readme/part.webp" alt="Fractera | What the Stripe starter solves">

## What the Stripe starter solves

Every app that sells asks for a secret key, a signature check and a journal. Ten apps, ten copies of the key. This service keeps one copy and gives any app a payment link in one call.

<br clear="left">

A teacher sells single lessons. The app asks for a link, the student pays on Stripe's page and comes back, and the lesson opens. The card number was never on the teacher's computer.

## What is new

- **Apps never hold the key.** They ask in their own name and get a link.
- **Each event is written once.** Stripe may repeat itself, the journal does not.
- **An agent that knows Stripe.** It prepares products and prices through Stripe's own MCP server, and money leaves only after your approval there.

<img align="left" width="150" height="164" src="public/images/readme/ai-agent-orchestrator.webp" alt="Fractera | Why every Fractera server has it">

## Why every Fractera server has it

The day an app wants to sell, its agent will look for a place to put the key. The place is ready before that day. It is off until you need it, because an empty cash desk should be closed.

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/claude-code-agents.webp" alt="Fractera | A Claude Code agent lives inside: finish it for yourself">

## A Claude Code agent lives inside: finish it for yourself

Enter the keys and it sells. Then make it yours: its Claude Code agent knows this code and Stripe, and can write subscriptions, receipts or an evening total.

<br clear="left">

Tell it what you want in its Telegram bot, in plain words. It works only in the folder of this service and shows a preview, and you accept or refuse. A Claude subscription is needed, programming skills are not.

## What is inside

- Payment page: Stripe Checkout. The card is typed on Stripe's side.
- Library: stripe 23.0.0 for Node.js. Links, status, check of signatures.
- Events: a signed webhook. Paid, failed, expired, returned.
- Journal: a file on your disk. Amount, status, app and order number.
- Agent: Claude Code with Stripe's MCP. Products and prices by your word.
- Keys: the service's own settings. Checked by a call to Stripe when entered.

## Input and output

| Request | It takes | It returns |
|---|---|---|
| `POST /api/stripe-checkout` | the app, its order number, an amount or a price, two addresses for the return | a link to pay and when it closes |
| `GET /api/stripe-status` | the number of the payment | paid, open or expired, with the amount |
| `GET /api/stripe-payments` | the name of an app | its payments and refunds |
| `POST /api/stripe-webhook` | an event signed by Stripe | 200, and a line in the journal |

```
POST /api/stripe-checkout
{ "element": "shop", "reference": "order-7", "amount": 1500,
  "currency": "usd", "description": "One lesson",
  "successUrl": "https://…/paid", "cancelUrl": "https://…/cart" }

200 { "id": "cs_…", "url": "https://checkout.stripe.com/…" }
```

## What you get

- **Keys in one place.** You enter them once in the panel. They are checked with Stripe and never shown again.
- **Payment links.** An app asks for a link and sends the buyer to Stripe. The card number never touches your node.
- **Paid or not.** The app asks for the status, and a journal keeps payments and refunds without the buyer's name, e-mail or card.
- **An agent that knows Stripe.** With a separate limited key it can set up products and prices in your account. Payouts and refunds wait for your approval in Stripe.

## Compared with Lemon Squeezy and your own code

|  | This starter | Lemon Squeezy | Your own Stripe code |
|---|---|---|---|
| Who is the seller for the tax office | you | they are | you |
| Fee over the bank's | none, only Stripe's own | 5% and 50 cents for a sale in all | none, only Stripe's own |
| Sales tax and VAT | on you | on them | on you |
| Subscriptions | no | yes | as you write it |
| Several apps, one account | ready | one store | each app from the start |
| Copies of the secret key | one | none, their system | one in every app |

The facts about the others are from their own pages, 24 December 2026.

You sell software to many countries and want somebody else to answer for taxes: Lemon Squeezy or Paddle, for 5% and 50 cents a sale. Subscriptions: Stripe Billing in your own code.

<img align="left" width="150" height="164" src="public/images/readme/launch-name.webp" alt="Fractera | How it works">

## How it works

It is installed switched off. You enter the keys, switch it on, and an app needs one call to get a payment page. Stripe reports the result to this service, which checks the signature and writes it down. If your computer was off, Stripe tries again for up to three days.

<br clear="left">

The same starter told at length, with a call you can copy: [Stripe starter](https://fractera.ai/en/starters/payments). The idea behind it: [Self-hosted AI agent architecture](https://fractera.ai/en/ai-workspace-architect).

## Where it ends

- One-time payments only: no subscriptions, no Stripe Connect, no taxes.
- A refund is made in Stripe, not from the node.
- Without your keys it answers that there are none.

<img align="left" width="150" height="164" src="public/images/readme/microservices-for-ai-agents.webp" alt="Fractera | How a native element differs from a custom one">

## How a native element differs from a custom one

A native service does one job for all the apps of the node. A [custom app](https://github.com/Fractera/fractera-custom-item-starter) is a product for people, with its site, projects and a Mini App in Telegram. This repository is a native one: you do not open it as a separate product, your apps call it. Both kinds have their own code, address and Claude Code agent. The comparison side by side is in the [native template](https://github.com/Fractera/fractera-native-item-starter#how-a-native-element-differs-from-a-custom-one).

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/launch-fork.webp" alt="Fractera | Get it free">

## Get it free

You install Fractera, not this repository alone. Nine steps take you from Claude on your computer to your own Mini App in Telegram.

<br clear="left">

1. **Install Claude for your computer** — [claude.com/download](https://claude.com/download) — and sign in. You need the Pro plan
   or higher, which includes Claude Code.
2. **Create a GitHub account** at [github.com](https://github.com) — your copy of the app will live there.
3. **Fork Fractera** (the main repository, not this one): [github.com/Fractera/web4-node-starter-kit/fork](https://github.com/Fractera/web4-node-starter-kit/fork).
4. **Copy the link to your fork:** the green **Code** button → the address that starts with `https://…`.
5. **Paste the link into Claude for your computer:** the **Code** tab → **Local** → an empty folder for the project → paste the link
   and send it. Nothing else to type.
6. **In a few seconds (three minutes at most) a window opens in your browser.** It shows how the base installs and asks for one
   thing: your Telegram bot.
7. **Create the bot** with [@BotFather](https://t.me/BotFather) as the window shows and paste its token — or BotFather's whole
   message — into the window.
8. **Open your new bot by the link the window gives, press «Start» and confirm the start of the install.**
9. **In 15–25 minutes the node is installed.** The install agent tells every stage in that chat; then the same bot becomes your
   node's main agent, which writes first, and its «Пульт» button opens your own Telegram Mini App for managing the agents.

> [!IMPORTANT]
> **A computer with 8 GB of memory: the first install may take about 30 minutes.** Building the node's core needs about 14–15 GB of
> memory and swap together — two builds measured on an 8 GB Linux server on 2026-11-13 peaked at 13.6 and 14.8 GiB. With less
> memory the system moves the rest to disk, so the build slows down but does not break.

Two rules: the node runs on **your** computer (a cloud session installs into a machine that disappears, so the install refuses there),
and there is **one node per computer**: new sites and apps are elements inside it. A computer that already has Fractera gets a choice in
the window — remove the old node and install the new one, or keep the old one.

Without Claude for the computer: install Claude Code CLI ([code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup)), run
`claude` in an empty folder, paste the same link — the same window opens.

See a live node: **[fractera.ai](https://fractera.ai/en)**. The site itself runs on one.

<img align="left" width="150" height="164" src="public/images/readme/launch-hero.webp" alt="Fractera | What a new node starts with">

## What a new node starts with

The first start brings the core, your Personal HQ and eleven native services. Each has its own repository, and each can be taken, read and changed.

<br clear="left">

| Part | What it does |
|---|---|
| [Fractera Core](https://github.com/Fractera/web4-node-starter-kit) | the main repository, the one you install: it knows every service and joins them together. Page: [self-hosted AI agent architecture](https://fractera.ai/en/ai-workspace-architect) |
| [Personal HQ](https://github.com/Fractera/fractera-custom-item-starter) | your proactive AI agent in Telegram, born from the custom template. Page: [proactive AI agent in Telegram](https://fractera.ai/en) |
| [Sign-in](https://github.com/Fractera/fractera-auth-starter) | who came and with which roles. Page: [Next.js auth starter](https://fractera.ai/en/starters/auth) |
| [Database](https://github.com/Fractera/fractera-data-starter) | a SQLite file for every app. Page: [SQLite database starter](https://fractera.ai/en/starters/database) |
| [File storage](https://github.com/Fractera/fractera-storage-starter) | pictures, videos and documents. Page: [self-hosted file storage starter](https://fractera.ai/en/starters/file-storage) |
| [Vector store](https://github.com/Fractera/fractera-vectors-starter) | search by meaning. Page: [vector database starter](https://fractera.ai/en/starters/vector-database) |
| [Own vectors](https://github.com/Fractera/fractera-embeddings-starter) | text into numbers without a key. Page: [local embeddings starter](https://fractera.ai/en/starters/embeddings) |
| [Knowledge graph](https://github.com/Fractera/fractera-graph-lightrag-starter) | things and the links between them. Page: [LightRAG starter](https://fractera.ai/en/starters/knowledge-graph) |
| [Deep memory](https://github.com/Fractera/fractera-memory-starter) | «remember» and «remind me about». Page: [long-term memory starter](https://fractera.ai/en/starters/memory) |
| [Settings](https://github.com/Fractera/fractera-config-starter) | one screen for all your sites. Page: [multi-site settings starter](https://fractera.ai/en/starters/settings) |
| [Marketplace](https://github.com/Fractera/fractera-market-client-starter) | ready starters for your node. Page: [AI marketplace client starter](https://fractera.ai/en/starters/marketplace) |
| [Fast cache](https://github.com/Fractera/fractera-redis-cache-starter) | off: the engine is not built yet. Page: [Redis cache starter](https://fractera.ai/en/starters/cache) |
| **Payments** (you are here) | off until you enter your Stripe keys. Page: [Stripe starter](https://fractera.ai/en/starters/payments) |

New parts are born from two templates: the [custom one](https://github.com/Fractera/fractera-custom-item-starter) for apps and the [native one](https://github.com/Fractera/fractera-native-item-starter) for services. The exact versions are in the [README of the core](https://github.com/Fractera/web4-node-starter-kit#in-the-fractera-project).

<p align="center">
  <a href="https://github.com/Fractera/fractera-stripe-starter"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-star.gif" alt="Star this repository on GitHub" width="400"></a>
</p>

## For developers

A native element of the node, built on the Fractera native element template (v0.1.20). It takes card payments through the owner's own
Stripe account for the other elements of the node, so an element that sells something needs no payment code and no Stripe keys of its own.

### What it gives the node

- **One place for the keys.** Only this element holds the owner's Stripe keys. The person enters them on this element's page in the
  core: **Settings → Payments → Web2** (`/<lang>/stripe/settings/payments/web2`, core door `/api/node/stripe`). They live in this element's
  `.env.local`: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` and `STRIPE_AGENT_API_KEY`. Never in git, never in
  another element.
- **Stripe tools for its own agent.** With an agent key the agent of this element gets Stripe's MCP server: it can look at and set up
  the owner's Stripe account (products, prices, webhook endpoints, a payment's history) — section «The agent's Stripe tools».
- **Payment links.** A selling element asks for a Stripe Checkout session and sends the buyer to its `url`: the payment page is on Stripe's
  side, so no card number reaches the node.
- **Payment status and a journal.** The seller asks for the status when the buyer comes back to its success page; Stripe also tells this
  element about finished payments and refunds through a signed webhook, and the element keeps a journal of them.

### Where it lives

The node installs it from this repository by the tag in the core registry into `WEB4-ITEMS/core/stripe`. Its port is given by the node
(`npm run a2a -- card stripe`), its journal is `<SERVICE_DATA_DIR>/stripe/payments.jsonl` (`data/services/stripe/` of the node), its
passport is `OWN-SERVICE-PROPS/`.

### Keys

| Variable | What | Checked before it is written |
|---|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` / `sk_live_…` (a restricted `rk_…` works too): the doors create Checkout sessions with it | a real call to Stripe (`GET /v1/balance`) |
| `STRIPE_PUBLISHABLE_KEY` | `pk_test_…` / `pk_live_…`, the same mode as the secret key | its format |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…`: the signing secret of the event destination the person creates on dashboard.stripe.com/webhooks | its format |
| `STRIPE_AGENT_API_KEY` | `rk_test_…` / `rk_live_…`: a restricted key created with «Authorizing agent access to your account», the same mode as the secret key | a real call to Stripe |

The screen sends only the fields that were filled in; the values never come back to the page. A key written to `.env.local` survives the
node's reinstall. The doors read the keys when the element starts: a new key works after its next start. The agent key works in the
agent's next session.

### Turning it on

It is installed turned off (`power.default: "off"` in the passport). Enter the keys first, then turn it on: the core's «Danger zone» card
«Turning the element on», or `npm run element:power -- stripe on` in the core.

### Doors

The three node doors are called by the other elements of this node on the machine's loopback with the node key (`X-Node-Key` =
`SETTINGS_SECRET`); the gate of `proxy.ts` lets the loopback through and the key decides inside. The port: ask the node
(`npm run a2a -- card stripe`), never remember it.

```js
// In a selling element (its own server code): one call for a payment link.
const res = await fetch(`http://127.0.0.1:${stripePort}/api/stripe-checkout`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-Node-Key': process.env.SETTINGS_SECRET },
  body: JSON.stringify({
    element: 'shop',                 // the id of the element that sells
    reference: 'order-7',            // its own order id; it comes back in the status, the journal and refunds
    amount: 1500, currency: 'usd',   // the smallest currency unit (cents); or priceId: 'price_…' instead of amount/currency/description
    description: 'One lesson',
    successUrl: 'https://shop.example.com/en/paid',
    cancelUrl: 'https://shop.example.com/en/cart',
    consent: { text: 'Delivered at once; no refund unless the law requires it.' }, // optional: a required terms box with these words (≤1200)
    expiresInMinutes: 30,            // optional: 30–1440, the payment page closes after it (status turns expired)
  }),
})
const { id, url, expiresAt } = await res.json()   // 200: send the buyer to url (expiresAt: Unix seconds) · 400 bad_consent / bad_expiry · 503 no_stripe_keys · 400 bad_… · 401 bad_key · 502 stripe_refused

// On the success page: is it paid?
const s = await (await fetch(`http://127.0.0.1:${stripePort}/api/stripe-status?id=${id}`, { headers: { 'X-Node-Key': process.env.SETTINGS_SECRET } })).json()
// { id, status: 'paid' | 'open' | 'expired', amount, currency, element, reference }

// The payments recorded for an element (from the webhook journal; works without Stripe keys)
const list = await (await fetch(`http://127.0.0.1:${stripePort}/api/stripe-payments?element=shop`, { headers: { 'X-Node-Key': process.env.SETTINGS_SECRET } })).json()
// { element: 'shop', payments: [{ event, type, at, session, amount, currency, element, reference, status }] }
```

**The webhook** `POST /api/stripe-webhook` is called by Stripe from the internet, through the element's public address
(`https://stripe.<your zone>/api/stripe-webhook`). It needs no session: the signature decides — the raw body, the `Stripe-Signature`
header and `STRIPE_WEBHOOK_SECRET` (docs.stripe.com/webhooks). Recorded: `checkout.session.completed`,
`checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, `charge.refunded`. One journal
line per event id: Stripe can deliver an event twice, and a repeat is answered 200 and not written again. The journal is
`<SERVICE_DATA_DIR>/stripe/payments.jsonl`, outside git; a line holds amounts, statuses and the seller's reference, never a buyer's name,
e-mail or card.

**When the computer is off.** Stripe retries a failed delivery for up to three days in live mode and three times over a few hours in a
sandbox; an event can also be resent by hand from the Stripe Dashboard (up to 15 days) or the Stripe CLI (up to 30 days) — docs.stripe.com/webhooks,
«automatic retries», read 2026-10-23. The webhook endpoint itself is created by the person in their Stripe Dashboard with the address above.

### The agent's Stripe tools

Stripe runs a remote MCP server, `https://mcp.stripe.com` (docs.stripe.com/mcp). This element's agent connects to it with the agent key,
not with OAuth: the agent works alone, and from December 2026 Stripe's MCP accepts only agent keys or OAuth.

- **How it is wired.** When the person saves an agent key, the core runs this element's `npm run mcp:stripe`. The script reads
  `STRIPE_AGENT_API_KEY` from `.env.local` and writes the project file `.mcp.json` with the server `stripe-agent` and the header
  `Authorization: Bearer <key>`. Without a key it removes that server, so nothing tries to connect. The node starts the agent with the
  node's environment, not this element's, so `${STRIPE_AGENT_API_KEY}` inside `.mcp.json` would stay empty; that is why the value is
  written into the file. `.mcp.json` is in `.gitignore` and never leaves this computer. The script prints only the mode, never the key.
- **No question at start.** `.claude/settings.json` approves `stripe-agent` in advance (`enabledMcpjsonServers`). Once the folder is
  trusted (Claude Code asks that once, at the agent's first start), a session never stops on «New MCP server found in this project», whose
  default answer is «Continue without using this MCP server». Check it without a model: `claude mcp get stripe-agent` in this folder shows
  a health check; without the approval it shows «⏸ Pending approval» (measured 2026-10-23, node step 573-4).
- **What guards the account.** The agent session runs in Claude Code's auto permission mode. On Stripe's side the agent key carries
  approval rules: payouts, refunds and account changes wait for a reviewer in Stripe, and an MCP write such as a refund gives the person a
  confirmation link that expires in 24 hours (docs.stripe.com/keys, docs.stripe.com/mcp).
- **Skills.** `use-stripe` (group `build-skills`) is the gatekeeper: which tool for which task, a sandbox first, keys by name only.
  `stripe-best-practices` is Stripe's own skill, vendored as a copy of 2026-10-23 with its payments and security references
  (`.claude/skills/stripe-best-practices/SOURCE.md`).
- **Not installed, on purpose:** the Stripe plugin for Claude Code, the Stripe CLI and `stripe agent setup`. Installing programs on the
  person's computer is the owner's decision, and an enabled plugin with an MCP server is loaded by every session on the machine.

### How to build it further

- New payment kinds (subscriptions, refunds from the interface, Stripe Connect, taxes, own card forms) — after this first version, by the
  owner's word.
- A push to the selling element when a payment arrives would be a behaviour of the system: it is built only by the owner's word.
- Each door is `app/api/<door>/route.ts` (key and JSON) plus `<door>.mjs` (the work) and `<door>.test.mjs` (`npm run test:<door>`).

### What it does not do

No subscriptions, no refunds started from the node, no Connect, no tax, no stored cards. Without the keys it answers `503 no_stripe_keys`.
With the element turned off nothing answers at all: turn it on after the keys are set. The node's screen writes keys and never removes
them; a key is stopped in Stripe (section «How to remove it»).

### Proof

`npm run test:stripe-checkout`, `test:stripe-status`, `test:stripe-payments`, `test:stripe-webhook` — samples without network; the
webhook samples sign events with Stripe's own library and check that a changed body or another secret is refused. A live payment needs the
owner's sandbox keys.

`npm run test:mcp-stripe` — samples of `npm run mcp:stripe` in a temporary folder: no key — no server; an agent key — the server
`stripe-agent` with the bearer header and the key never printed; a secret key in its place — refused; the key removed — only `stripe-agent`
leaves. A connected Stripe MCP needs the owner's agent key.

### How to remove it

It is a built-in element: the core does not delete it. Turn it off: the «Danger zone» card «Turning the element on», or
`npm run element:power -- stripe off` in the core. To stop a key, choose «Expire key» for it on dashboard.stripe.com/apikeys: it stops
working at once (docs.stripe.com/keys). The node's screen only writes keys, so the old lines stay in `.env.local` until new keys replace
them.

### In the Fractera project

The code is open under the MIT license and the copy on your node is yours. The node installs this element from this repository
(`Fractera/fractera-stripe-starter`) by the tag written in the core registry.

### Callers — who calls, whose key pays, whose history (core step 920)

Every element of the node may call this element's doors. Three things are the same in every native element; everything else — the
request, the settings, the provider — is its own. Keep this section when you rewrite the README, and name your integrations in it.

1. **Who calls** — from the key in `X-Node-Key`, never from the request: `nodeCaller()` (`lib/node-key.ts`) gives `{ kind: "node" }` or
   `{ kind: "element", id }`. An «element id» in a body is never trusted.
2. **Whose key pays** — the card (`OWN-SERVICE-PROPS/A2A-CARD.json`) says it: an integration of `process`
   (`{ kind: "integration", what, service, env, docs, keys, payer, fallback }`) and, on every door that pays, `spends: ["<ENV NAME>"]`.
   `payer: "caller"` — each caller pays with its own key, typed once by its person in the window «on behalf of» that element; without
   one — `412 no_caller_key` with the window's command, or (`fallback: "owner-for-project"`) the owner's key for a caller of the same
   project. `payer: "owner"` — the owner pays, for the project's own callers only. A caller of another owner never runs on the owner's
   key: provider licences forbid passing it on (Exa's terms, https://exa.ai/terms, 1.1 and 4.2(e)).
3. **The request** — this element's own input, as the card's `input` example shows.

Always also: the cost of the call in every answer; history and memory belong to the caller and another caller never reads them; one
line of the node's ledger per paid call (`lib/usage-ledger.cjs`) — for whom and whose key paid, never the key. Optional: the caller's own
settings (not secret) through a door of yours. How to build it — the skill `serve-callers` and `lib/callers/callers.mjs` (`paidCall`); the core checks the card on
`describe:publish` (`npm run check:passport`), and `npm run check:callers` (in the prebuild) checks the code: the key has one reader,
the card and the code agree, a door's outside call is paid through `paidCall` or marked `@owner-call` / `@free-call` with its reason. The code that calls a provider holds the key it calls with: advise a separate key for
every native element.

