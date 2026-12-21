# budhasushant.com.np · Portfolio v7

Personal portfolio for **Sushant Budha Chhetri**, cybersecurity student (BSc IT in Cyber Security, APU / APIIT).
Plain HTML, CSS and JavaScript. No framework, no build step, no tracking.

## Files

```
index.html                 The whole page
assets/css/style.css       Styles (dark theme)
assets/js/main.js          CERTIFICATES list (top of file), terminal, 3D sphere, filters, clock, menu
assets/certs/              Certificate images (JPG, newest first via the "issued" date)
assets/img/                Put your photo here (sushant.jpg)
cv/                        Your resume PDF (the Resume buttons download it)
favicon.svg, og-image.jpg  Tab icon and social share preview
404.html                   "Page not found"
_headers                   Security headers for Cloudflare Pages / Netlify
.htaccess                  Same headers + HTTPS redirect for Apache / cPanel hosting
.well-known/security.txt   Security contact (RFC 9116). Renew the Expires date every year.
robots.txt, sitemap.xml    For Google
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
- `category` is one of `security`, `ctf`, `tech`, `design`, `leadership`, `events`, `experience`, `general` (filter buttons appear automatically).
- `drive` is the Google Drive link. Every card shows a **Verify on Google Drive** button for it.
- `verify` (optional) is the issuer's own verification page (Coursera, Credly, CodexSec…). It adds a second button labelled `verifyLabel`.
- `id` (optional) is the credential ID printed on the certificate.
- The whole certificate is shown (never cropped) in a certificate-shaped frame. Clicking the image enlarges it.
- The first 4 show; the rest appear with "Show all".
- The counter ("05 Certificates · 01 Event") updates by itself.

## Put it online (free: GitHub + Cloudflare Pages)

1. Create a GitHub repository and upload everything in this folder (keep `.well-known` and `_headers`).
2. In Cloudflare → Workers & Pages → Create → Pages → connect the repository. Build command: none. Output folder: `/`.
3. Add the custom domain `budhasushant.com.np` in the Pages project (Custom domains).
4. `_headers` applies the security headers automatically. Check them at https://securityheaders.com.

GitHub Pages alone also works, but it ignores `_headers`, so the security headers only apply on Cloudflare Pages / Netlify.
On cPanel (Apache) hosting, `.htaccess` does the same job.

## Add your photo

Save a square photo as `assets/img/sushant.jpg`, then in `index.html` replace

```html
<div class="avatar"><span>S<b>B</b></span></div>
```

with

```html
<div class="avatar"><img src="assets/img/sushant.jpg" alt="Sushant Budha Chhetri"></div>
```

## Other edits

- **After changing `main.js` or `style.css`** (adding a certificate, for example), change the date in `?v=2026-12-21` on their two links in `index.html` (e.g. to today's date). Cloudflare tells browsers to keep these files for 4 hours, so without a new `?v=` visitors keep seeing the old version.

- **Resume:** replace `cv/Sushant-Budha-Chhetri-CV.pdf` (keep the file name).
- **New role:** copy a `<details class="tile rv">` block in EXPERIENCE; set `data-start` / `data-end` ("present" works). Durations are automatic.
- **New project:** copy an `<article class="tile w-card rv" data-cat="security|web|design">` block in WORK.
- **Terminal answers:** edit the `C = { ... }` commands in `assets/js/main.js` (e.g. `whoami`, `projects`, `nisc`).
- **Social icons** come from Font Awesome (cdnjs). The Content-Security-Policy already allows `https://cdnjs.cloudflare.com`.
  For extra hardening, add `integrity="sha384-…"` attributes from the cdnjs page to the two Font Awesome `<script>` tags.
