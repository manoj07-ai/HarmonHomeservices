# HarmonHomeservices

HARMANspot Home Care Services is a static site. All web assets are in public/.

Run locally from the repository root with `python -m http.server 8080 --bind 127.0.0.1 --directory public`.

Cloudflare Workers uses `npx wrangler deploy` from the repository root. No build step is needed. To check the configuration locally, run `npx wrangler deploy --dry-run`.
