# Deploying ReserveX Web

The site is one fully static Next.js export. There is no server code, API or database, so any static host works (S3 + CloudFront, Cloudflare Pages, Netlify, Vercel, GitHub Pages, nginx).

## Build

```sh
pnpm install --frozen-lockfile
NEXT_PUBLIC_SITE_URL=https://reservexlabs.com \
NEXT_PUBLIC_CONTACT_EMAIL=info@reservexlabs.com \
pnpm build
```

Output is `out/`:

| Path | What |
|---|---|
| `out/index.html` | ReserveX Trader (`/`) |
| `out/labs/index.html` | ReserveX tokenisation (`/labs/`) |
| `out/404.html` | Not-found page |
| `out/_next/static/` | Hashed JS, CSS and fonts (cache forever) |
| `out/icon.png`, `out/apple-icon.png`, `out/opengraph-image.png`, `out/twitter-image.png`, `out/labs/opengraph-image.png`, `out/labs/twitter-image.png` | Favicon and social cards (static files from `app/`) |
| `out/robots.txt`, `out/sitemap.xml` | SEO |

`NEXT_PUBLIC_*` values are inlined at build time, so build once per environment.

## AWS Amplify (current host)

App `reservex-web` (`d3v9r26aqd0rrf`, us-east-2), branch `main`, manual (zip) deploys. The app already has the security headers, `/_next/static` caching and a 404 rule configured.

```sh
pnpm build
(cd out && zip -qr ../site.zip .)
aws amplify create-deployment --app-id d3v9r26aqd0rrf --branch-name main   # note jobId and zipUploadUrl
curl -X PUT -H 'Content-Type: application/zip' --data-binary @site.zip "<zipUploadUrl>"
aws amplify start-deployment --app-id d3v9r26aqd0rrf --branch-name main --job-id <jobId>
```

### Domain

`reservexlabs.com` and `www` are connected through an Amplify domain association with an Amplify-managed certificate. DNS is in Route 53 (same AWS account); Amplify created the apex, `www` and certificate-validation records. Leave the MX and TXT records alone: they carry Google mail and site verification.

Redirect rules, in order. `aws amplify update-app --custom-rules` replaces the whole list, so always pass both:

| Source | Target | Status |
|---|---|---|
| `https://www.reservexlabs.com` | `https://reservexlabs.com` | `301` |
| `/<*>` | `/404.html` | `404-200` (serves the page with a real 404; plain `404` redirects and returns 200) |

## Any other static host

Upload the contents of `out/` to the web root. Two settings matter:

1. **Directory index:** serve `index.html` for `/` and `/labs/`. On CloudFront with an S3 origin, add a CloudFront Function that appends `index.html` to paths ending in `/`.
2. **404:** serve `404.html` with status 404.

Recommended response headers: HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`. Cache `/_next/static/*` for a year (`immutable`).

## Waitlist

There is no waitlist backend. "Join the waitlist" opens an email to `NEXT_PUBLIC_CONTACT_EMAIL` with the subject "ReserveX Trader waitlist".

## Local preview of the production build

```sh
pnpm build && pnpm start   # serves out/ at http://localhost:3000
```
