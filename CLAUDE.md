# CLAUDE.md

Marketing site for ReserveX: one static Next.js app with two pages. **ReserveX Trader** is `/` and **ReserveX tokenisation** is `/labs/`.

**Read `HANDOFF.md`** for the designs, tokens, copy and content rules. The visual and copy references are in `design/`.

**Structure overrides HANDOFF.md §2 and §7** (decided 2026-11-24): a single app, not a Turborepo monorepo; the two sites are routes, not separate domains; no waitlist backend ("Join the waitlist" is a `mailto:`). Keep it simple: don't reintroduce a monorepo, API routes or server code.

## Layout
- `app/page.tsx` Trader, `app/labs/page.tsx` tokenisation, `app/layout.tsx` shared shell
- `components/ui` shared primitives (Nav, Footer, Button, Card, …), `components/trader`, `components/labs` page sections
- `lib/` fonts and site constants
- `scripts/` content and copy checks (run by CI)

## Ground rules
- Build to the designs exactly: copy word for word, tokens as specified. Don't invent new sections or rewrite copy.
- `design/*.dc.html` are references only. Never import or serve them.
- Stack: pnpm, Next.js 14 App Router (static export), TypeScript, Tailwind, next/font.
- British English.
- **Trader page (`/`):** zero crypto or virtual-asset vocabulary (token, blockchain, onchain, crypto, virtual asset, tokenisation), including in the URL it links to. `scripts/check-content.mjs` enforces it.
- **Tokenisation page (`/labs/`):** zero third-party company names.
- Never imply ReserveX holds client money. Never claim the Token Issuance Platform licence is granted.
- Approved copy changes against the designs live in `APPROVED_CHANGES` in `scripts/check-copy.mjs`.
