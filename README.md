# reservex-web

Marketing site for ReserveX: one static Next.js app with two pages.

| Page | Route | Source | Design |
|---|---|---|---|
| ReserveX Trader: the front door to Kenya’s capital markets | `/` | `app/page.tsx` | `design/trader-home.dc.html` |
| ReserveX: tokenising African capital markets | `/labs/` | `app/labs/page.tsx` | `design/reservex-tokenisation.dc.html` |

- Spec: [`HANDOFF.md`](./HANDOFF.md)
- Agent instructions: [`CLAUDE.md`](./CLAUDE.md)
- Deployment (any static host): [`docs/DEPLOY.md`](./docs/DEPLOY.md)

## Layout

```
app/               Routes: / (Trader), /labs/ (tokenisation), metadata images, robots, sitemap
components/ui      Shared primitives: Nav, Footer, Button, Card, Section, …
components/trader  Trader page sections
components/labs    Tokenisation page sections
lib/               Fonts and site constants
scripts/           CI content and copy checks
design/            Approved design references (never imported or served)
```

## Develop

Requires Node 20+ and pnpm 10.

```sh
pnpm install
pnpm dev          # http://localhost:3000 and http://localhost:3000/labs/
```

## Check and build

```sh
pnpm typecheck && pnpm lint
pnpm build        # static output in out/
pnpm check        # content rules (HANDOFF §6) + word-for-word copy check against design/
pnpm start        # preview out/ at http://localhost:3000
```

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for metadata (canonical, OG, sitemap). Default `https://reservexlabs.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address for “Book a conversation” and “Join the waitlist”. Default `info@reservexlabs.com` |

See `.env.example`.
