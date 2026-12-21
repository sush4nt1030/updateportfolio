(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NOW = new Date();
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  /* =====================================================================
     CERTIFICATES: add one object per certificate. The list is sorted
     newest first automatically (by "issued"), so order here does not matter.
       title     certificate name
       issuer    who issued it (e.g. "Google · Coursera")
       issued    issue date as YYYY-MM-DD (used for newest-first sorting)
       date      date shown on the card, e.g. "Aug 2025" (optional)
       category  "security" | "ctf" | "tech" | "design" | "leadership" | "events" | "experience" | "general"
       image     path to the certificate image (JPG), e.g. "assets/certs/play-it-safe.jpg"
                 (shown in full at its real proportions)
       drive     Google Drive link to the full-size JPEG ("Anyone with the link" can view)
       verify    issuer's own verification page (optional)
       verifyLabel  text for the issuer button (optional, default "Verify on issuer site")
       id        credential ID (optional)
     ===================================================================== */
  const CERTIFICATES = [
    {
      title: 'HackTheWeb CTF 2026', issuer: 'Peshawar Pentesters', issued: '2026-12-05', date: '05 Dec 2026', category: 'ctf',
      image: 'assets/certs/hacktheweb-ctf-2026.jpg', id: 'HTW26-XP8Z-38Z2',
      drive: 'https://drive.google.com/file/d/11zzSK3uwGODayhODhgnzjj_q31R2r2Dg/view?usp=sharing',
      verify: 'https://peshawarpentesters.org/verify', verifyLabel: 'Verify on issuer site'
    },
    {
      title: 'Hackerverse CTF: AI Red Teaming', issuer: 'EC-Council · Hackerverse', issued: '2026-10-27', date: '27 Oct 2026', category: 'ctf',
      image: 'assets/certs/hackerverse-ctf-ai-red-teaming.jpg', id: '2954',
      drive: 'https://drive.google.com/file/d/1UL1FufA0wU2sQGrV9oCZ_Xl3MdjiP05k/view?usp=sharing'
    },
    {
      title: 'BlackOut Sector CTF: Origin', issuer: 'CodexSec · Capture The Flag Division', issued: '2026-10-20', date: '20 Oct 2026', category: 'ctf',
      image: 'assets/certs/codexsec-blackout-sector-ctf.jpg', id: 'CDX-OFF-2026-745769',
      drive: 'https://drive.google.com/file/d/1FWV2iExlEaGOX9Sbd9Dl3-UOMB9qmORC/view?usp=sharing',
      verify: 'https://events.codexseclabs.com/certificates/verify/?cert_num=CDX-OFF-2026-745769', verifyLabel: 'Verify on CodexSec'
    },
    {
      title: 'Nepal Youth Entrepreneurship Summit (NYES 2026): Delegate', issuer: 'Nepal Business Institute · CBFIN', issued: '2026-10-09', date: '09 Oct 2026', category: 'events',
      image: 'assets/certs/nyes-2026-delegate.jpg',
      drive: 'https://drive.google.com/file/d/1g59tV5UiKLzQp9lP7hXuNPi7mr7OoPiq/view?usp=sharing'
    },
    {
      title: 'Ethical Hacking & Web Application Penetration Testing', issuer: 'Global Cybersecurity Community Forum (GCCF) · LBEF College', issued: '2026-09-19', date: 'Sep 2026', category: 'security',
      image: 'assets/certs/ethical-hacking-web-app-pentesting.jpg',
      drive: 'https://drive.google.com/file/d/1PJAhMwC_jXgS0T8chAsVFykD7fsZvJTC/view?usp=sharing'
    },
    {
      title: 'Google Cybersecurity Professional Certificate', issuer: 'Google · Coursera', issued: '2026-08-18', date: '18 Aug 2026', category: 'security',
      image: 'assets/certs/google-cybersecurity.jpg',
      drive: 'https://drive.google.com/file/d/1VxainhbDX-IL6q6OsmutlqiZXqgbuwAu/view?usp=sharing',
      verify: 'https://coursera.org/share/5b21885d1e7ebfc5c92f950aac5b611b', verifyLabel: 'Verify on Coursera'
    },
    {
      title: '111 Days of Learning for Change', issuer: 'Code for Change Kathmandu', issued: '2026-08-09', date: '', category: 'tech',
      image: 'assets/certs/111-days-of-learning.jpg',
      drive: 'https://drive.google.com/file/d/1t45lDz2HNlxWM9e4D7aZ-1IwrW4Mu9Nz/view?usp=sharing'
    },
    {
      title: 'LBEF CTF Competition 2026: First Position', issuer: 'LBEF Cyber Security Club · LBEF College', issued: '2026-05-29', date: '28–29 May 2026', category: 'ctf',
      image: 'assets/certs/lbef-ctf-2026-first-position.jpg',
      drive: 'https://drive.google.com/file/d/1s0pVcU2lmspgCRBkySdyXO7S5pAR3Ykm/view?usp=sharing'
    },
    {
      title: 'Android Bug Bounty Hunting: Hunt Like a Rat', issuer: 'EC-Council · CodeRed', issued: '2025-12-27', date: '27 Dec 2025', category: 'security',
      image: 'assets/certs/codered-android-bug-bounty.jpg', id: '461766',
      drive: 'https://drive.google.com/file/d/1BTWz_ZzAACU6fcNrnojVjEg4_JzJl5vD/view?usp=sharing'
    },
    {
      title: 'Graphic Design & Digital Marketing', issuer: 'WoM Academy', issued: '2024-08-27', date: '23–25 Aug 2024', category: 'design',
      image: 'assets/certs/wom-graphic-design-digital-marketing.jpg',
      drive: 'https://drive.google.com/file/d/1tvwlaxBb-4aaZy6h-QqJKGkAhTKK1lTJ/view?usp=sharing'
    },
    {
      title: 'Web Development with Django: 2-Day Workshop', issuer: 'Code for Change Kathmandu · Code for Change Chitwan', issued: '2024-06-29', date: '28–29 Jun 2024', category: 'tech',
      image: 'assets/certs/django-web-development-workshop.jpg',
      drive: 'https://drive.google.com/file/d/1Uj9HbyljYPtvdGt3aJMPHDXL11XVD-M7/view?usp=sharing'
    },
    {
      title: 'Experience Letter: Team Lead, Digitisation Project', issuer: 'General Technology Pvt. Ltd.', issued: '2024-06-25', date: 'Oct 2023 – Jun 2024', category: 'experience',
      image: 'assets/certs/gentech-experience-letter.jpg',
      drive: 'https://drive.google.com/file/d/1rXhBql86aOmGp3Q_w7GnaNLzYYWFowEY/view?usp=sharing'
    }
  ];
  // Newest first, whatever order the entries above are written in.
  CERTIFICATES.sort((a, b) => String(b.issued || '').localeCompare(String(a.issued || '')));
  document.documentElement.classList.add('js');
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = u => (/^(https?:|mailto:|tel:)/i.test(u || '') || /^[\w./-]+$/.test(u || '')) ? u : '';
  // "Google · Coursera" reads as "Google, Coursera" on the page
  const plain = s => String(s || '').replace(/\s*·\s*/g, ', ');
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  $$('[data-year]').forEach(el => { el.textContent = NOW.getFullYear(); });

  /* ---- Dark / light mode ---- */
  const root = document.documentElement, themeBtn = $('#themeBtn');
  const themeMeta = $('meta[name="theme-color"]');
  const applyTheme = t => {
    root.setAttribute('data-theme', t);
    if (themeMeta) themeMeta.setAttribute('content', t === 'light' ? '#F5F6FA' : '#07080F');
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(t === 'light'));
      themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
      themeBtn.title = t === 'light' ? 'Dark mode' : 'Light mode';
    }
  };
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  if (themeBtn) themeBtn.addEventListener('click', e => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', next); } catch (err) { /* storage blocked */ }
    if (reduce || !document.startViewTransition) { applyTheme(next); return; }
    // the new theme grows out of the button as a circle
    const r = themeBtn.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => applyTheme(next));
    vt.ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  });
  // follow the system setting until the visitor picks one
  try {
    const mq = matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener('change', ev => { let saved = null; try { saved = localStorage.getItem('theme'); } catch (err) { /* */ } if (!saved) applyTheme(ev.matches ? 'light' : 'dark'); });
  } catch (err) { /* old browser */ }

  /* ---- Header: menu and scrolled state ---- */
  const bar = $('#topBar'), menuBtn = $('#menuBtn');
  const setMenu = open => {
    if (!bar || !menuBtn) return;
    bar.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  if (menuBtn) menuBtn.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && bar && bar.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', e => { if (bar && bar.classList.contains('open') && !bar.contains(e.target)) setMenu(false); });

  /* ---- Kathmandu clock and today's date ---- */
  const clocks = $$('[data-clock]'), today = $('#today');
  const tick = () => {
    let t = 'NPT', d = '';
    try {
      const now = new Date();
      t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit' }).format(now);
      d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', day: 'numeric', month: 'short', year: 'numeric' }).format(now);
    } catch (e) { /* old browser: keep the fallback */ }
    clocks.forEach(c => { c.textContent = t; });
    if (today && d) today.textContent = d;
  };
  tick(); setInterval(tick, 15000);

  /* ---- Role dates and durations ---- */
  const ym = s => { const [y, m] = s.split('-').map(Number); return { y, m }; };
  const nowYM = { y: NOW.getFullYear(), m: NOW.getMonth() + 1 };
  const fmt = d => `${MONTHS[d.m - 1]} ${d.y}`;
  const months = (a, b) => (b.y - a.y) * 12 + (b.m - a.m) + 1;
  const dur = n => { const y = Math.floor(n / 12), m = n % 12, p = []; if (y) p.push(`${y} yr${y > 1 ? 's' : ''}`); if (m) p.push(`${m} mo${m > 1 ? 's' : ''}`); return p.join(' ') || '1 mo'; };
  $$('.role[data-start]').forEach(d => {
    const w = d.querySelector('[data-when]'); if (!w) return;
    const s = ym(d.dataset.start), present = d.dataset.end === 'present', e = present ? nowYM : ym(d.dataset.end);
    w.textContent = `${fmt(s)} – ${present ? 'Present' : fmt(e)}`;
    const b = document.createElement('b'); b.textContent = dur(Math.max(1, months(s, e))); w.appendChild(b);
  });
  const years = Math.floor((months({ y: 2022, m: 7 }, nowYM) - 1) / 12);
  const yrs = $('#yrs'); if (yrs) yrs.textContent = years + '+';
  const statYrs = $('#statYrs'); if (statYrs) { statYrs.dataset.count = years; statYrs.textContent = years; }
  const nCerts = CERTIFICATES.filter(c => c.category !== 'events').length;
  const statCerts = $('#statCerts'); if (statCerts) { statCerts.dataset.count = nCerts; statCerts.textContent = nCerts; }

  /* ---- Reveal on scroll, count-up numbers ---- */
  const countUp = el => {
    const n = +el.dataset.count; if (!n || reduce) { el.textContent = n || el.textContent; return; }
    const t0 = performance.now(), D = 1300;
    const step = now => { const p = clamp((now - t0) / D, 0, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && !reduce) {
    const groups = new Map();
    $$('.rv').forEach(el => { const p = el.parentElement, i = groups.get(p) || 0; groups.set(p, i + 1); el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms'; });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      setTimeout(() => { e.target.style.transitionDelay = ''; }, 1200);
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(el => io.observe(el));
    const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } }), { threshold: .6 });
    $$('[data-count]').forEach(el => { el.textContent = '0'; co.observe(el); });
  } else {
    $$('.rv').forEach(el => el.classList.add('in'));
  }

  /* ---- Glass: cards tilt toward the pointer, light follows it ---- */
  if (hover && !reduce) {
    let tilted = null;
    const reset = el => { if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } };
    const SHEEN = '.glass, .proj, .cert-card, .hc, .ctf-card';
    document.addEventListener('pointermove', e => {
      if (!e.target.closest) return;
      const el = e.target.closest('[data-tilt]');
      if (el !== tilted) { reset(tilted); tilted = el; }
      if (el) {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        const k = el.classList.contains('hc') ? 1.6 : 1;
        el.style.setProperty('--rx', ((.5 - y) * 4 * k).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - .5) * 5 * k).toFixed(2) + 'deg');
      }
      const s = e.target.closest(SHEEN);
      if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
    }, { passive: true });
  }

  /* ---- Journey: the line fills and dots light up as you scroll ---- */
  const tl = $('#timeline'), tlFill = $('#tlFill'), tlItems = $$('.tl-item');
  const onTl = () => {
    if (!tl) return;
    const r = tl.getBoundingClientRect(), mark = innerHeight * .6;
    const p = clamp((mark - r.top) / Math.max(1, r.height), 0, 1);
    if (tlFill) tlFill.style.transform = `scaleY(${p.toFixed(4)})`;
    tlItems.forEach(li => li.classList.toggle('lit', li.getBoundingClientRect().top + 30 < mark));
  };

  /* ---- Scroll: header state and timeline ---- */
  const onScroll = () => {
    if (bar) bar.classList.toggle('scrolled', scrollY > 30);
    onTl();
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  /* ---- Certificates: render, filter, lightbox ---- */
  const CAT_NAMES = { security: 'Security', ctf: 'CTF', tech: 'Tech', design: 'Design', leadership: 'Leadership', events: 'Events', experience: 'Experience', general: 'General' };
  const slug = c => String(c.image || c.title).split('/').pop().replace(/\.[a-z]+$/i, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const grid = $('#certGrid'), LIMIT = 6;
  let certFilter = 'all', showAll = false;

  const lb = $('#lightbox');
  const openLb = c => {
    if (!lb || typeof lb.showModal !== 'function') { if (c.image) window.location.href = c.image; return; }
    $('#lbImg').src = c.image; $('#lbImg').alt = `${c.title} certificate`;
    $('#lbTitle').textContent = c.title;
    $('#lbBy').textContent = [plain(c.issuer), c.date].filter(Boolean).join(', ');
    const d = $('#lbDrive'), dUrl = safeUrl(c.drive);
    d.hidden = !dUrl; if (dUrl) d.href = dUrl;
    const v = $('#lbVerify'), vUrl = safeUrl(c.verify);
    v.hidden = !vUrl; if (vUrl) { v.href = vUrl; v.textContent = c.verifyLabel || 'Verify on issuer site'; }
    lb.showModal();
  };
  if (lb) {
    $('#lbClose').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }

  const renderCerts = () => {
    if (!grid) return;
    grid.textContent = '';
    const list = CERTIFICATES.filter(c => certFilter === 'all' || c.category === certFilter);
    list.forEach((c, i) => {
      const card = document.createElement('article');
      card.className = 'cert-card' + (c.category === 'ctf' ? ' ctf' : '');
      card.id = 'cert-' + slug(c);
      card.setAttribute('data-tilt', '');
      if (!showAll && i >= LIMIT) card.hidden = true;
      const img = safeUrl(c.image), url = safeUrl(c.verify), drive = safeUrl(c.drive);
      card.innerHTML =
        (img ? `<button class="cert-frame" type="button" aria-label="Enlarge the ${esc(c.title)} certificate"><img src="${esc(img)}" alt="${esc(c.title)} certificate issued by ${esc(plain(c.issuer))}" loading="lazy" decoding="async" width="1600" height="1200"><span class="zoom" aria-hidden="true">Enlarge</span></button>` : '') +
        `<div class="cert-body">
          <p class="cert-meta"><span class="cat">${esc(CAT_NAMES[c.category] || 'Certificate')}</span>${c.date ? `<span>${esc(c.date)}</span>` : ''}</p>
          <h3>${esc(c.title)}</h3>
          <p class="by">${esc(plain(c.issuer))}</p>
          ${c.id ? `<p class="cid">Credential ID <code>${esc(c.id)}</code></p>` : ''}
          <div class="cert-actions">
            ${drive ? `<a class="btn btn-solid btn-sm" href="${esc(drive)}" target="_blank" rel="noopener noreferrer" aria-label="Verify ${esc(c.title)} on Google Drive (opens in a new tab)">Verify on Google Drive</a>` : ''}
            ${url ? `<a class="btn btn-glass btn-sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(c.verifyLabel || 'Verify on issuer site')}</a>` : ''}
            ${img ? `<button class="textbtn" type="button" data-view>Enlarge</button>` : ''}
          </div>
        </div>`;
      card.querySelectorAll('.cert-frame, [data-view]').forEach(b => b.addEventListener('click', () => openLb(c)));
      grid.appendChild(card);
    });
    const moreWrap = $('#certMoreWrap');
    if (moreWrap) { moreWrap.hidden = list.length <= LIMIT || showAll; $('#certMore').textContent = `Show all ${list.length} certificates`; }
    const cnt = $('#certCount');
    if (cnt) {
      const nEv = CERTIFICATES.filter(c => c.category === 'events').length, nCert = CERTIFICATES.length - nEv;
      cnt.innerHTML = `<b>${nCert}</b> certificates` + (nEv ? ` and <b>${nEv}</b> event${nEv > 1 ? 's' : ''}` : '');
    }
  };
  const cf = $('#certFilters');
  const setCertFilter = k => {
    certFilter = k; showAll = false;
    if (cf) cf.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.filter === k)));
    renderCerts();
  };
  if (cf) {
    const cats = ['all', ...Object.keys(CAT_NAMES).filter(k => CERTIFICATES.some(c => c.category === k))];
    cats.forEach(k => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.filter = k;
      b.textContent = k === 'all' ? 'All' : CAT_NAMES[k]; b.setAttribute('aria-pressed', String(k === 'all'));
      b.addEventListener('click', () => setCertFilter(k));
      cf.appendChild(b);
    });
  }
  const more = $('#certMore'); if (more) more.addEventListener('click', () => { showAll = true; renderCerts(); });
  renderCerts();

  // CTF cards: jump to that competition's certificate
  $$('.ctf-list a[data-cert]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    setCertFilter('ctf');
    const card = document.getElementById('cert-' + a.dataset.cert);
    if (!card) { $('#certificates').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 2400);
    const btn = card.querySelector('.cert-frame'); if (btn) btn.focus({ preventScroll: true });
  }));
  /* ---- Terminal ---- */
  const out = $('#termOut'), form = $('#termForm'), input = $('#termInput');
  if (out && form && input) {
    const LI = 'https://www.linkedin.com/in/sushant-budha-chhetri-25a792282/';
    const LINKS = {
      linkedin: LI, instagram: 'https://www.instagram.com/sushant_budha10/', facebook: 'https://www.facebook.com/sushant.budha.chhetri.2025',
      whatsapp: 'https://wa.me/9779826599812', email: 'mailto:contact@budhasushant.com.np', bugv: 'https://bugv.io/', techaxis: 'https://techaxis.com.np/'
    };
    const link = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text || href)}</a>`;
    const SECTIONS = ['ctf', 'about', 'journey', 'experience', 'work', 'skills', 'certificates', 'terminal', 'now', 'contact'];
    const XP = [
      ['Sep 2026 – now', 'President, LBEF Entrepreneur Club'], ['current', 'Student Ambassador, BugV'], ['Jun 2026 – now', 'Student Partner, TechAxis'],
      ['Apr 2026 – now', 'Social Media Manager, Leo Club of Samarpan LBEF'], ['Apr – Jul 2026', 'General Member, Code for Change'],
      ['May – Jul 2025', 'Social Media Designer (intern), Delta Dynamics'], ['Oct 2023 – Jun 2024', 'Team Lead, General Technology Pvt. Ltd.'],
      ['Jul 2022 – now', 'Self-employed, Twilr Production']
    ];
    const ktm = () => { try { return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', dateStyle: 'medium', timeStyle: 'short' }).format(new Date()); } catch (e) { return new Date().toString(); } };
    const C = {
      help: () => `<span class="hd">Available commands</span>
  <span class="ok">whoami</span>       who I am
  <span class="ok">about</span>        a short summary
  <span class="ok">neofetch</span>     profile at a glance
  <span class="ok">experience</span>   roles and dates
  <span class="ok">education</span>    where I study
  <span class="ok">skills</span>       tools I use
  <span class="ok">certs</span>        certificates
  <span class="ok">projects</span>     things I've built
  <span class="ok">nisc</span>         what I'm building now
  <span class="ok">contact</span>      how to reach me
  <span class="ok">socials</span>      social links
  <span class="ok">open</span> &lt;name&gt;  linkedin · instagram · facebook · whatsapp · email
  <span class="ok">ls</span> / <span class="ok">cd</span> &lt;section&gt;  jump around this page
  <span class="ok">theme</span>        switch dark / light mode
  <span class="ok">date</span>  <span class="ok">history</span>  <span class="ok">echo</span>  <span class="ok">clear</span>`,
      whoami: () => `<span class="hd">Sushant Budha Chhetri</span>
Cybersecurity Student · BSc IT in Cyber Security @ APU / APIIT
President, LBEF Entrepreneur Club · Student Ambassador, BugV`,
      about: () => `I'm a student interested in cybersecurity, digital design and building useful projects.
I learn by doing, share what I learn, and enjoy working with people who bring different ideas.
I'm open to internships, projects, collaborations and learning from experienced people.`,
      neofetch: () => `<span class="ok">sushant</span>@<span class="ok">portfolio</span>
<span class="mut">-----------------</span>
<span class="ok">Role</span>      Cybersecurity Student
<span class="ok">Study</span>     BSc IT, Cyber Security (APU, 2025–2028)
<span class="ok">Base</span>      Kathmandu · Nepalgunj, Nepal
<span class="ok">Leads</span>     LBEF Entrepreneur Club (President)
<span class="ok">Security</span>  Kali Linux, Burp Suite, Rocky Linux
<span class="ok">Labs</span>      TryHackMe, Hack The Box
<span class="ok">Web</span>       HTML, CSS, JavaScript, WordPress
<span class="ok">Design</span>    Canva, Figma, Premiere / CapCut
<span class="ok">Status</span>    open to internships`,
      experience: () => `<span class="hd">Experience</span>\n` + XP.map(([d, r]) => `  <span class="mut">${d.padEnd(20, ' ')}</span>${esc(r)}`).join('\n'),
      education: () => `<span class="hd">Education</span>
  <span class="mut">2025 – 2028</span>  BSc IT in Cyber Security, APU / APIIT
  <span class="mut">2022 – 2024</span>  Computer Science, Sagarmatha E.B School`,
      skills: () => `<span class="hd">Skills</span>
  <span class="ok">security</span>   Kali Linux · Burp Suite · Rocky Linux · Linux &amp; Bash
  <span class="ok">web</span>        HTML · CSS · JavaScript · WordPress
  <span class="ok">design</span>     Canva · Figma · Premiere / CapCut · Meta Business Suite
  <span class="ok">labs</span>       TryHackMe · Hack The Box
  <span class="ok">people</span>     Leadership · Team management · Event planning`,
      certs: () => `<span class="hd">Certificates</span>\n` + CERTIFICATES.map(c => `  <span class="ok">✓</span> ${esc(c.title)} <span class="mut">(${esc(c.issuer)})</span>`).join('\n') + `\n<span class="mut">Type</span> cd certificates <span class="mut">to see them with images.</span>`,
      projects: () => `<span class="hd">Projects</span>
  <span class="ok">•</span> SWABUD, student opportunity platform: swabud.tech
  <span class="ok">•</span> NISC website &amp; member portal <span class="warn">[in progress]</span>
  <span class="ok">•</span> Hands-on security labs on TryHackMe &amp; Hack The Box
  <span class="ok">•</span> This portfolio: HTML, CSS, JS, strict CSP and security.txt
  <span class="ok">•</span> Twilr Production: design, content and digital growth
  <span class="ok">•</span> Social media design for Delta Dynamics and Leo Club`,
      nisc: () => `<span class="hd">NISC website &amp; member portal</span> <span class="warn">[in progress]</span>
Official website for the Nepalgunj IT Students Community, with a member login portal.
  <span class="ok">roles</span>    Admin · Team · Student
  <span class="ok">accounts</span> created by admins only, no public sign-up
  <span class="ok">hosting</span>  Cloudflare + GitHub`,
      contact: () => `<span class="hd">Contact</span>
  <span class="ok">email</span>     ${link('mailto:contact@budhasushant.com.np', 'contact@budhasushant.com.np')}
  <span class="ok">phone</span>     ${link('tel:+9779826599812', '+977 9826599812')}
  <span class="ok">whatsapp</span>  ${link(LINKS.whatsapp, 'wa.me/9779826599812')}
  <span class="ok">linkedin</span>  ${link(LI, 'sushant-budha-chhetri')}`,
      socials: () => Object.entries(LINKS).filter(([k]) => ['linkedin', 'instagram', 'facebook', 'whatsapp'].includes(k)).map(([k, v]) => `  <span class="ok">${k.padEnd(10, ' ')}</span>${link(v)}`).join('\n'),
      ls: () => SECTIONS.map(x => `<span class="ok">${x}/</span>`).join('  '),
      date: () => `${ktm()} <span class="mut">(Kathmandu, UTC+5:45)</span>`,
      pwd: () => '/home/sushant/portfolio',
      history: () => hist.map((h, i) => `  <span class="mut">${String(i + 1).padStart(3, ' ')}</span>  ${esc(h)}`).join('\n') || '<span class="mut">no history yet</span>',
      sudo: args => /hire/.test(args.join(' '))
        ? `<span class="ok">[sudo] access granted.</span> Great choice. Reach me at ${link('mailto:contact@budhasushant.com.np?subject=Let%27s%20work%20together', 'contact@budhasushant.com.np')}`
        : `<span class="warn">sushant is not in the sudoers file.</span> This incident will be reported.`,
      echo: args => esc(args.join(' ')),
      theme: () => {
        const b = document.getElementById('themeBtn');
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        if (b) setTimeout(() => b.click(), 60);
        return `<span class="mut">switching to</span> ${next} mode`;
      },
      open: args => { const k = (args[0] || '').toLowerCase(); return LINKS[k] ? `Open ${esc(k)}: ${link(LINKS[k])}` : `<span class="err">open: unknown target</span> <span class="mut">try: linkedin, instagram, facebook, whatsapp, email</span>`; },
      cd: args => {
        const t = (args[0] || '').replace(/\/$/, '').toLowerCase();
        if (!t || t === '~' || t === '..') { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return '<span class="mut">back to the top</span>'; }
        const el = document.getElementById(t);
        if (!el || !SECTIONS.includes(t)) return `<span class="err">cd: no such section: ${esc(t)}</span> <span class="mut">(type ls)</span>`;
        setTimeout(() => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 150);
        return `<span class="mut">moving to</span> ${esc(t)}/`;
      }
    };
    C.xp = C.experience; C.edu = C.education; C.tools = C.skills; C.certificates = C.certs; C.work = C.projects; C.man = C.help; C['?'] = C.help;
    const hist = []; let hIdx = 0;
    const print = (html, cls) => { const d = document.createElement('span'); d.className = 'ln' + (cls ? ' ' + cls : ''); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    const run = raw => {
      const line = raw.trim();
      print(`<span class="ps">~$</span> ${esc(line)}`);
      if (!line) return;
      hist.push(line); hIdx = hist.length;
      const [cmd, ...args] = line.split(/\s+/);
      const key = cmd.toLowerCase();
      if (key === 'clear' || key === 'cls') { out.textContent = ''; return; }
      const fn = C[key];
      print(fn ? fn(args) : `<span class="err">command not found: ${esc(cmd)}</span> <span class="mut">(type help)</span>`);
    };
    print(`<span class="hd">sushant@portfolio</span> <span class="mut">last login ${ktm()} from Kathmandu</span>
Welcome. Type <span class="ok">help</span> to see what I can show you.`);
    form.addEventListener('submit', e => { e.preventDefault(); run(input.value); input.value = ''; });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp') { if (hIdx > 0) { hIdx--; input.value = hist[hIdx]; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (hIdx < hist.length - 1) { hIdx++; input.value = hist[hIdx]; } else { hIdx = hist.length; input.value = ''; } e.preventDefault(); }
      else if (e.key === 'Tab') {
        const v = input.value.trim().toLowerCase(); if (!v) return;
        const hit = Object.keys(C).concat(['clear']).filter(k => k.startsWith(v));
        if (hit.length === 1) { input.value = hit[0] + ' '; e.preventDefault(); }
        else if (hit.length > 1) { print(hit.join('  '), 'mut'); e.preventDefault(); }
      }
    });
    $('#term').addEventListener('click', e => { if (!e.target.closest('a')) input.focus({ preventScroll: true }); });
    $$('#cmdChips button').forEach(b => b.addEventListener('click', () => { run(b.dataset.cmd); }));
    // First time the terminal scrolls into view, it types "neofetch" by itself
    // (skipped if the visitor has already typed something).
    if ('IntersectionObserver' in window) {
      const demo = 'neofetch';
      const to = new IntersectionObserver(es => {
        if (!es[0].isIntersecting) return;
        to.disconnect();
        if (hist.length || input.value) return;
        if (reduce) { run(demo); return; }
        let i = 0;
        const type = () => {
          if (hist.length || (input.value && input.value !== demo.slice(0, i))) return;
          if (i < demo.length) { input.value = demo.slice(0, ++i); setTimeout(type, 70 + Math.random() * 60); }
          else setTimeout(() => { if (input.value === demo) { run(demo); input.value = ''; } }, 350);
        };
        setTimeout(type, 500);
      }, { threshold: .5 });
      to.observe($('#term'));
    }
  }


  /* ---- Work filters ---- */
  const projects = $$('#work .proj'), wbtns = $$('#work .seg button');
  wbtns.forEach(btn => btn.addEventListener('click', () => {
    wbtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    const f = btn.dataset.filter;
    projects.forEach(p => { p.hidden = !(f === 'all' || p.dataset.cat === f); });
  }));

  /* ---- Active nav link ---- */
  if ('IntersectionObserver' in window) {
    const links = new Map($$('#nav a[href^="#"]').map(a => [a.getAttribute('href').slice(1), a]));
    const alias = { experience: 'journey', now: 'terminal' };
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const a = links.get(e.target.id) || links.get(alias[e.target.id]);
      links.forEach(x => { x.classList.remove('is-active'); x.removeAttribute('aria-current'); });
      if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => so.observe(s));
  }

  /* ---- Copy email ---- */
  const EMAIL = 'contact@budhasushant.com.np', copyBtn = $('#copyEmail');
  if (copyBtn) copyBtn.addEventListener('click', () => {
    const done = t => { copyBtn.textContent = t; clearTimeout(copyBtn._t); copyBtn._t = setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2400); };
    const selectIt = () => { const r = document.createRange(); r.selectNodeContents($('#emailText')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); done('Press Ctrl+C'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(EMAIL).then(() => done('Copied'), selectIt); else selectIt();
  });
})();
