# budhasushant.com.np · Portfolio v8

Personal portfolio for **Sushant Budha Chhetri**, cybersecurity student (BSc IT in Cyber Security, APU / APIIT).
Plain HTML, CSS and JavaScript. No framework, no build step, no tracking.

The design is an expedition map: snow-white paper, navy type, contour lines and crimson pennants
(the shape of Nepal's flag). The hero map plants one numbered flag for each CTF certificate, joined by a
route in date order. Type is Archivo (one family, wide for headings); IBM Plex Mono is used only in the
terminal and for credential IDs.

## Files

```
index.html                 The whole page (the hero map SVG is inside it)
assets/css/style.css       Styles
assets/js/main.js          CERTIFICATES list (top of file), terminal, filters, clock, menu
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

### CTF certificates and the hero map

The map in the hero has 4 flags, one per CTF certificate, numbered oldest first. Each CTF card says
"Flag N on the map", worked out from the dates. A fifth CTF certificate still shows up in the
certificate list, but gets no flag label until a fifth flag is drawn on the map. To add one, copy a
`<g class="flag f4" …>` line inside `<svg class="topo">` in `index.html`, change its `translate(x y)`
position, number and class (`f5`), extend the route path (`d="M262 915 L…"`, in both places) to the
new position, and add a row to the map key list (`<ol class="key-list">`) underneath.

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
  `?v=2026-12-21.2` on their two links in `index.html` and on the stylesheet link in `404.html`
  (e.g. to today's date). Cloudflare tells browsers to keep these files for 4 hours, so without a new
  `?v=` visitors keep seeing the old version.
- **Resume:** replace `cv/Sushant-Budha-Chhetri-CV.pdf` (keep the file name).
- **New role:** copy a `<details>` block in the EXPERIENCE section (`<div class="roles">`); set
  `data-start` / `data-end` (`present` works). Dates and durations are filled in automatically.
- **New journey step:** copy an `<li>` inside a year's `<ul>` in the JOURNEY section, or a whole
  `<li class="stage">` for a new year. Move `class="stage now"` to the newest year.
- **New project:** copy an `<article class="project" data-cat="security|web|design">` block in WORK.
- **Terminal answers:** edit the `C = { ... }` commands in `assets/js/main.js` (e.g. `whoami`, `projects`, `nisc`).
- **No inline styles:** the Content Security Policy blocks `style="…"` attributes and `<style>` tags,
  so put all styling in `assets/css/style.css`.
- **Social share image:** `og-image.jpg` (1200×630). If you replace it, keep the same size and name.
