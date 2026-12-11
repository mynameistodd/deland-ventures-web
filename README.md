# DeLand Ventures LLC (`delandventures.com`)

Corporate and portfolio website for **DeLand Ventures LLC**, highlighting ownership and operation of our commercial software and Chelsea, Michigan community web properties. Deployed at the edge on **Cloudflare Workers + Static Assets** via the `cf` CLI.

## Owned & Operated Properties

- **Freight Guard** (`https://freight.delandventures.com`) — Shopify LTL pallet shipping rate engine and two-way checkout parcel guardrails with zero-PII retention.
- **chelseami.us** (`https://chelseami.us`) — Chelsea, Michigan community hub and local activity directory (also serving `ChelseaMichigan.us` and `ChelseaMI.info`).
- **Community Phone Book** (`https://phonebook.chelseami.us`) — Private, opt-in family and group contact directory with PostgreSQL Row Level Security and unified verification for sibling tools.
- **photos.chelseami.us** (`https://photos.chelseami.us`) — Chelsea Community Photos, private high-resolution youth sports and event galleries unlocked via Community Phone Book access.

## File Structure

```text
├── public/
│   ├── favicon.svg       # Geometric DV monogram icon
│   ├── index.html        # Main landing page
│   └── style.css         # Responsive stylesheet
├── cloudflare.config.ts  # Cloudflare CLI (cf) Worker & custom domain config
├── wrangler.config.ts    # Static assets directory config (./public)
├── package.json          # Scripts & dev dependencies (cf, wrangler)
└── README.md             # Project documentation
```

## Local Development & Deployment (`cf` CLI)

```powershell
# Install dependencies
npm install

# Run local Cloudflare dev server
npm run dev
# (or: npx cf dev)

# Build static assets bundle
npm run build
# (or: npx cf build)

# Authenticate and deploy to Cloudflare Workers Static Assets
npx cf auth login
npm run deploy
# (or: npx cf deploy)
```

Configured custom domains in `cloudflare.config.ts`: `delandventures.com` and `www.delandventures.com`.
