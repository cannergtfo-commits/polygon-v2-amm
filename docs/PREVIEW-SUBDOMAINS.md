# Preview: moving swaps and the app store to subdomains

This file is part of a preview branch. Do not treat it as a live cutover. GitHub Pages settings, DNS, and `docs/CNAME` were not changed.

## What GitHub Pages can and cannot do

This site is one GitHub Pages deployment of the `docs/` folder. `docs/CNAME` is `blazarforce.net`. GitHub Pages allows **one custom domain per site** (www is treated as an alias of that domain). A second hostname such as `bzb.blazarforce.net` or `app.blazarforce.net` will **not** automatically show different root content.

A hostname check inside `index.html` is not enough. If those names are pointed at this same Pages site, GitHub still serves the site configured for `blazarforce.net`, or refuses the unknown host. Pages cannot map two custom domains to two different root pages.

## What this preview does instead

| Future host | Preview path on this site | Original URL kept |
| --- | --- | --- |
| `bzb.blazarforce.net` | `/bzb.html` and `/bzb/` | n/a (homepage is now BBC) |
| `app.blazarforce.net` | `/app/` | `/blazar-apps.html` stays the live store URL |

- `docs/bzb.html` is a byte-for-byte copy of the previous swaps homepage. Relative assets (`css/`, `js/`, images) resolve from the site root, so the page works at `/bzb.html`.
- `docs/bzb/index.html` is the same page plus `<base href="/">` so `/bzb/` also loads those assets.
- `docs/blazar-apps.html` is unchanged, so existing links keep working.
- `docs/app/index.html` is a copy of the store plus `<base href="/">` so `/app/` works as a preview of the future subdomain root.

## Recommended later setup

**Recommended:** keep one Pages site, and put a reverse proxy or Cloudflare Worker in front of the two new hostnames.

Why: the swaps page and the app store both load many root-relative files (`css/style.css`, `js/*.js`, icons, starter packs). Serving those hostnames from the same `docs/` tree avoids copying binaries and letting checksums drift.

### Owner steps for `bzb.blazarforce.net` (do these only after review)

1. Leave `docs/CNAME` as `blazarforce.net`. Do not add a second custom domain in this repo's Pages settings.
2. Create DNS for `bzb.blazarforce.net` at the DNS host (this preview does not do that).
3. Point that name at the reverse proxy, not as a second GitHub Pages custom domain.
4. Configure the proxy:
   - `GET /` on `bzb.blazarforce.net` → fetch `https://blazarforce.net/bzb.html` (or `/bzb/`).
   - Pass through `/css/`, `/js/`, `/audio/`, images, and other asset paths to `https://blazarforce.net/`.
   - Keep the browser URL on `bzb.blazarforce.net`.
5. Open `https://bzb.blazarforce.net/` and confirm Swap, Profile, Liquidity, Stake, Leaderboard, wallet connect, and the chart still work.
6. After that works, the BBC homepage links can be switched from `/bzb.html` to `https://bzb.blazarforce.net/`.

### Owner steps for `app.blazarforce.net` (do these only after review)

1. Leave `/blazar-apps.html` in place. Outside links already use `https://blazarforce.net/blazar-apps.html`.
2. Create DNS for `app.blazarforce.net`.
3. Point that name at the same reverse proxy.
4. Configure the proxy:
   - `GET /` on `app.blazarforce.net` → fetch `https://blazarforce.net/blazar-apps.html` (or `/app/`).
   - Pass through `/css/`, `/js/`, icons, `/downloads/`, and other asset paths to `https://blazarforce.net/`.
5. Open `https://app.blazarforce.net/` and confirm every card, download, SHA-256, and the BBC chip still work.
6. After that works, homepage links can be switched from `blazar-apps.html` to `https://app.blazarforce.net/`. Until then, keep linking the current working URL.

## Other options considered

1. **Separate GitHub Pages repositories**, one per subdomain. Each repo would set its own custom domain. The swaps page or store HTML would become that repo's `index.html`. Assets would either be copied (easy to drift) or loaded from `https://blazarforce.net/` with absolute URLs (requires editing the preserved pages).
2. **Copy the pages to `/bzb/` and `/app/` only**, and tell people to use those paths. This works on the current domain with no DNS change. It does not by itself make the subdomains work.
3. **Hostname check in JavaScript.** Rejected as the serving method: GitHub Pages will not present this site on an unconfigured extra hostname, and a script cannot fix that.

## DNS records the owner would add later

Use the DNS host that already serves `blazarforce.net`. Typical records, after the proxy exists:

- `bzb` CNAME → the proxy hostname
- `app` CNAME → the proxy hostname

If the proxy is Cloudflare, those names can be proxied CNAMEs. Do not point them at `cannergtfo-commits.github.io` unless a **separate** Pages site has been created and that hostname has been added as **that** site's custom domain.

GitHub Pages apex records for `blazarforce.net` itself stay as they are. This preview does not change them.
