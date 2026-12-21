# budhasushant.com.np · Portfolio v9 "Night summit"

Personal portfolio for **Sushant Budha Chhetri**, cybersecurity student (BSc IT in Cyber Security, APU / APIIT).
Plain HTML, CSS and JavaScript. No framework, no build step, no tracking.

The design is a night sky over the Himalaya in the colours of Nepal's flag: deep blue, crimson and white.
The hero is a live 3D mountain range drawn as glowing points on a `<canvas>`, swept by a crimson security
"scan" beam. One numbered pennant flag stands on a summit for each CTF certificate, joined by a route in
date order. The name is set in Anybody, a variable font whose letters widen near the mouse pointer.
Body text is Instrument Sans; JetBrains Mono is used in the terminal and for credential IDs.

Everything moving respects "reduce motion": the mountains are drawn once, nothing slides in, and the
Journey section scrolls sideways by itself instead of being pinned.

## Files

```
index.html                 The whole page
assets/css/style.css       Styles
assets/js/main.js          CERTIFICATES list (top of file), 3D mountains, terminal, filters, clock, menu
assets/certs/              Certificate images (JPG, newest first via the "issued" date)
cv/                        Your resume PDF (the Resume buttons download it)
favicon.svg, og-image.jpg  Tab icon and social share preview (1200×630)
404.html                   "Page not found"
.well-known/security.txt   Security contact (RFC 9116). Renew the Expires date every year.
.nojekyll                  Tells GitHub Pages to publish .well-known (keep it)
_headers                   Security headers, used only if the site moves to Cloudflare Pages / Netlify
robots.txt, sitemap.xml    For Google
CNAME                      Custom domain for GitHub Pages (www.budhasushant.com.np)
```

## Add a certificate (JPG image + Google Drive verify link)

1. Save the certificate as a **JPG** (not PDF) in `assets/certs/`, e.g. `assets/certs/google-play-it-safe.jpg`.
   Got a PDF? Export page 1 as JPG first. Keep it about 1600px wide and under 400 KB, and remove photo
   metadata (phone pictures can contain the GPS location where they were taken).
2. Upload the full-size JPG to the Google Drive folder **Certificate**, then Share → General access →
   **Anyone with the link** → Viewer, and copy the link. (If it stays "Restricted", visitors see "Request access".)
3. Open `assets/js/main.js`. At the top there is `const CERTIFICATES = [ ... ]`. Add one entry:

```js
{ title: 'Play It Safe: Manage Security Risks', issuer: 'Google · Coursera', issued: '2025-08-14', date: 'Aug 2025',
  category: 'security', image: 'assets/certs/google-play-it-safe.jpg',
  drive: 'https://drive.google.com/file/d/XXXXXXXX/view?usp=sharing',
  verify: 'https://coursera.org/verify/XXXXXXXX', verifyLabel: 'Verify on Coursera', id: 'XXXXXXXX' },
```

- `issued` (YYYY-MM-DD) sorts the list **newest first** automatically, so you can add entries anywhere in the list.
- `date` is the text shown on the card (e.g. `05 Dec 2026` or `28–29 May 2026`). Leave it `''` if the certificate has no date.
- `issuer`: separate names with `·`; the page shows them as "Google, Coursera".
- `category` is one of `security`, `ctf`, `tech`, `design`, `leadership`, `events`, `experience`, `general` (filter buttons appear automatically).
- `drive` is the Google Drive link. Every card shows a **Verify on Google Drive** button for it.
- `verify` (optional) is the issuer's own verification page (Coursera, Credly, CodexSec…). It adds a second button labelled `verifyLabel`.
- `id` (optional) is the credential ID printed on the certificate.
- The whole certificate is shown (never cropped). Clicking it enlarges it.
- The first 6 show; the rest appear with "Show all".
- The counter ("11 certificates and 1 event") updates by itself.
- Then change the `?v=` date on the CSS and JS links (see "Other edits").

### CTF certificates and the mountain flags

The mountains in the hero carry 4 flags, one per CTF certificate, numbered oldest first. Each CTF card
shows "Flag N", worked out from the dates. A fifth CTF certificate still shows up in the certificate
list, but gets no flag until a fifth summit is added. To add one, in `assets/js/main.js`:

1. Add a summit to `const PEAKS = [ … ]` as `[x, z, height]`, for example `[1.7, 3.8, 1.3]`
   (x is left/right, z is distance, height about 0.6 to 1.4). The route joins the summits in list order.
2. Change `const MAP_FLAGS = 4;` to `5`.
3. In `index.html`, add a row to the flag list (`<ol class="flags-list">`) in the hero, with
   `data-cert="…"` set to the certificate image's file name without `.jpg`.

## Hosting (GitHub Pages + Cloudflare)

The site is published by GitHub Pages from the `main` branch, with Cloudflare in front of
`www.budhasushant.com.np`.

- GitHub Pages ignores `_headers`. The Content Security Policy is set with a `<meta>` tag in
  `index.html` and `404.html` instead. Other headers (HSTS, X-Frame-Options…) need a Cloudflare
  Transform Rule (Rules → Transform Rules → Modify Response Header).
- **Apex domain:** `budhasushant.com.np` (without www) should be **Proxied** (orange cloud) in Cloudflare DNS,
  with a Redirect Rule `budhasushant.com.np/*` → `https://www.budhasushant.com.np/${1}` (301).
  Otherwise visitors who type the address without www get a certificate warning.
- Canonical links, the sitemap and social previews all use `https://www.budhasushant.com.np/`.

## Other edits

- **After changing `main.js` or `style.css`** (adding a certificate, for example), change the version in
  `?v=2026-12-21.3` on their two links in `index.html` and on the stylesheet link in `404.html`
  (e.g. to today's date). Cloudflare tells browsers to keep these files for 4 hours, so without a new
  `?v=` visitors keep seeing the old version.
- **Resume:** replace `cv/Sushant-Budha-Chhetri-CV.pdf` (keep the file name).
- **New role:** copy a `<details class="role">` block in the EXPERIENCE section (`<div class="roles">`); set
  `data-start` / `data-end` (`present` works). Dates and durations are filled in automatically.
- **New journey step:** copy an `<li>` inside a year's `<ul>` in the JOURNEY section, or a whole
  `<li class="yr">` card for a new year (before the dashed "Next" card). Move `yr-now` to the newest year.
  The sideways scroll adapts to the number of cards by itself.
- **New project:** copy an `<article class="proj" data-cat="security|web|design" data-tilt>` block in WORK.
  Its picture at the top is a small HTML drawing inside `<div class="art …">`; copy one from another project.
- **Numbers under the hero** ("CTFs in 2026", roles): edit the `data-count` values in the `.stats` list.
  The certificate count and years of experience are filled in automatically.
- **Terminal answers:** edit the `C = { ... }` commands in `assets/js/main.js` (e.g. `whoami`, `projects`, `nisc`).
- **No inline styles:** the Content Security Policy blocks `style="…"` attributes and `<style>` tags,
  so put all styling in `assets/css/style.css`.
- **Social share image:** `og-image.jpg` (1200×630). If you replace it, keep the same size and name.
