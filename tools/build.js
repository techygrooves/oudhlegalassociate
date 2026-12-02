// Static site generator for Oudh Legal Associate.
// Usage: node tools/build.js   (writes HTML files into the repository root)
const fs = require('fs');
const path = require('path');
const { practice, articles } = require('./content');

const OUT = path.join(__dirname, '..');
const ADV = 'Irfan Ahmad Khan';
const PHONES = [
  ['+919452066749', '+91 94520 66749'],
  ['+917081874307', '+91 70818 74307'],
  ['+917905079207', '+91 79050 79207'],
];
const WHATSAPP = '919452066749';

const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const bySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));

function fmtDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
function readTime(html) {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 200)) + ' min read';
}
const icon = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;

function header(r, active) {
  const a = (k) => (active === k ? ' class="active"' : '');
  return `
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="${r}index.html" class="brand">
        <span class="brand-mark">⚖</span>
        <span class="brand-text">
          <span class="brand-name">Oudh Legal Associate</span>
          <span class="brand-tag">Advocates &amp; Legal Consultants</span>
        </span>
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="nav" id="nav">
        <a href="${r}index.html"${a('home')}>Home</a>
        <a href="${r}index.html#about">About</a>
        <div class="dropdown">
          <a href="${r}practice/index.html"${a('practice')}>Practice Areas <span class="caret">▾</span></a>
          <div class="dropdown-menu">
            ${practice.map((p) => `<a href="${r}practice/${p.slug}.html">${p.title}</a>`).join('\n            ')}
          </div>
        </div>
        <a href="${r}blog/index.html"${a('blog')}>Blog</a>
        <a href="${r}index.html#contact" class="nav-cta">Contact</a>
      </nav>
    </div>
  </header>`;
}

function disclaimer() {
  return `
  <div class="disclaimer" id="disclaimer" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
    <div class="disclaimer-box">
      <h2 id="disclaimer-title">Disclaimer</h2>
      <p>As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. By clicking “I Agree”, you acknowledge that:</p>
      <ul>
        <li>There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from us or any of our members to solicit any work through this website.</li>
        <li>You wish to gain more information about Oudh Legal Associate for your own information and use.</li>
        <li>The information on this website, including blog articles, is not legal advice. No lawyer–client relationship is created by the use of this website.</li>
      </ul>
      <button class="btn btn-gold" id="agree-btn">I Agree</button>
    </div>
  </div>`;
}

function ctaBand(r) {
  return `
  <section class="cta-band">
    <div class="container cta-inner">
      <div>
        <h2>Need advice on your matter?</h2>
        <p>Speak with Adv. ${ADV} — High Court Lucknow &amp; District Courts.</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-gold" href="tel:${PHONES[0][0]}">Call ${PHONES[0][1]}</a>
        <a class="btn btn-outline" href="${r}index.html#contact">All Contact Details</a>
      </div>
    </div>
  </section>`;
}

function footer(r) {
  return `
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <div class="brand footer-brand">
          <span class="brand-mark">⚖</span>
          <span class="brand-name">Oudh Legal Associate</span>
        </div>
        <p>Adv. ${ADV}<br>Advocate, High Court Lucknow &amp; District Courts<br>20+ years of practice</p>
      </div>
      <div>
        <h4>Practice Areas</h4>
        <ul class="footer-links">
          ${practice.map((p) => `<li><a href="${r}practice/${p.slug}.html">${p.title}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <h4>Chambers</h4>
        <p>C-328, Block-G<br>High Court, Lucknow<br><br>HR Legal Associates<br>Opp. Shia P.G. College<br>Sitapur Road, Lucknow</p>
      </div>
      <div>
        <h4>Contact</h4>
        <p>${PHONES.map(([t, d]) => `<a href="tel:${t}">${d}</a>`).join('<br>')}</p>
        <p><a href="${r}blog/index.html">Read our Blog →</a></p>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>© <span id="year"></span> Oudh Legal Associate. All rights reserved.</p>
      <p class="small">The content of this website is for information only and does not constitute legal advice or solicitation, in accordance with the Bar Council of India Rules.</p>
    </div>
  </footer>`;
}

function layout({ r, title, desc, active, body, bodyClass = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc.replace(/"/g, '&quot;')}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${r}css/style.css">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${disclaimer()}
${header(r, active)}
${body}
${footer(r)}
  <script src="${r}js/main.js"></script>
</body>
</html>
`;
}

function pageHero(eyebrow, title, sub, crumbs) {
  return `
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">${crumbs}</nav>
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      ${sub ? `<p class="page-hero-sub">${sub}</p>` : ''}
    </div>
  </section>`;
}

function practiceCard(p, r) {
  return `
        <a class="card card-link" href="${r}practice/${p.slug}.html">
          <div class="card-icon">${icon(p.icon)}</div>
          <h3>${p.title}</h3>
          <p>${p.short}</p>
          <span class="card-more">Learn more →</span>
        </a>`;
}

function articleCard(a, r) {
  return `
        <article class="post-card">
          <a href="${r}blog/${a.slug}.html" class="post-card-link">
            <span class="post-cat">${a.category}</span>
            <h3>${a.title}</h3>
            <p>${a.excerpt}</p>
            <span class="post-meta">${fmtDate(a.date)} · ${readTime(a.body)}</span>
          </a>
        </article>`;
}

function faqList(faqs) {
  return `<div class="faq">${faqs
    .map(([q, a]) => `
        <details>
          <summary>${q}</summary>
          <p>${a}</p>
        </details>`)
    .join('')}
      </div>`;
}

// ---------- Home ----------
function home() {
  const r = '';
  const homeFaqs = [
    ['In which courts does Adv. Irfan Ahmad Khan practise?', 'The practice appears before the Hon’ble High Court of Judicature at Allahabad, Lucknow Bench, the District and Sessions Courts, Family Courts, Revenue Courts, U.P. RERA and environmental authorities.'],
    ['How do I book a consultation?', 'Call or WhatsApp on any of the numbers listed on this page to fix an appointment at the High Court chamber (C-328, Block-G) or the office chamber at HR Legal Associates, opposite Shia P.G. College, Sitapur Road, Lucknow.'],
    ['What documents should I bring to the first meeting?', 'Bring copies of all documents connected to your matter — FIR, notices, court orders, agreements, property papers or revenue records — along with your identity proof. A short written timeline of events is very helpful.'],
    ['Is my consultation confidential?', 'Yes. Communications between an advocate and client are privileged and are kept strictly confidential.'],
  ];
  const body = `
  <section class="hero">
    <div class="container hero-content">
      <p class="eyebrow">High Court, Lucknow &nbsp;•&nbsp; District Courts</p>
      <h1>Oudh Legal Associate</h1>
      <p class="hero-name">Adv. ${ADV}</p>
      <p class="hero-sub">Two decades of dedicated legal practice — principled counsel, careful drafting and committed representation before the Hon’ble High Court and the District Courts.</p>
      <div class="hero-actions">
        <a href="#contact" class="btn btn-gold">Book a Consultation</a>
        <a href="practice/index.html" class="btn btn-outline">Our Practice Areas</a>
      </div>
    </div>
    <div class="hero-stats container">
      <div class="stat"><span class="stat-num">20+</span><span class="stat-label">Years of Practice</span></div>
      <div class="stat"><span class="stat-num">2</span><span class="stat-label">Chambers in Lucknow</span></div>
      <div class="stat"><span class="stat-num">6</span><span class="stat-label">Core Practice Areas</span></div>
    </div>
  </section>

  <section class="section about" id="about">
    <div class="container about-grid">
      <div class="about-photo">
        <div class="photo-frame">
          <!-- Replace images/irfan-adv.jpg with the advocate's photograph -->
          <img src="images/irfan-adv.jpg" alt="Advocate ${ADV}" onerror="this.parentElement.classList.add('no-photo')">
          <div class="photo-placeholder">
            <span>⚖</span>
            <small>Advocate Photograph<br>images/irfan-adv.jpg</small>
          </div>
        </div>
        <div class="photo-caption">
          <strong>Adv. ${ADV}</strong>
          <span>Advocate, High Court Lucknow</span>
        </div>
      </div>
      <div class="about-text">
        <p class="eyebrow dark">About the Advocate</p>
        <h2 class="section-title left">Experience you can rely on</h2>
        <div class="divider left"></div>
        <p>Oudh Legal Associate is led by <strong>Advocate ${ADV}</strong>, who has been practising law for <strong>more than 20 years</strong> before the Hon’ble High Court of Judicature at Allahabad, Lucknow Bench, and the District Courts of Uttar Pradesh.</p>
        <p>Over two decades, the practice has built a reputation for thorough preparation, honest advice and persuasive advocacy across criminal, civil, revenue, family, property and environmental matters. Every brief receives personal attention — from the first consultation to the final order.</p>
        <ul class="highlights">
          <li>Writ petitions, appeals, revisions &amp; bail matters before the High Court</li>
          <li>Trials, suits and proceedings in District &amp; Revenue Courts</li>
          <li>Drafting &amp; registration of deeds, wills and agreements</li>
          <li>Confidential, client-focused legal consultation</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section practice" id="practice">
    <div class="container">
      <p class="eyebrow center dark">What We Do</p>
      <h2 class="section-title">Practice Areas</h2>
      <div class="divider"></div>
      <div class="cards">${practice.map((p) => practiceCard(p, r)).join('')}
      </div>
    </div>
  </section>

  <section class="section why">
    <div class="container">
      <p class="eyebrow center dark">Why Clients Trust Us</p>
      <h2 class="section-title">Our Commitment</h2>
      <div class="divider"></div>
      <div class="why-grid">
        <div class="why-item"><span class="why-num">01</span><h3>Two Decades of Experience</h3><p>Over 20 years of courtroom practice before the High Court and subordinate courts of Uttar Pradesh.</p></div>
        <div class="why-item"><span class="why-num">02</span><h3>Personal Attention</h3><p>Your matter is handled directly by the advocate — not passed from desk to desk.</p></div>
        <div class="why-item"><span class="why-num">03</span><h3>Honest Advice</h3><p>A clear assessment of your case, including its risks, so that you can take informed decisions.</p></div>
        <div class="why-item"><span class="why-num">04</span><h3>Strict Confidentiality</h3><p>All communications are privileged and handled with complete discretion.</p></div>
      </div>
    </div>
  </section>

  <section class="section process">
    <div class="container">
      <p class="eyebrow center dark">How We Work</p>
      <h2 class="section-title">From Consultation to Resolution</h2>
      <div class="divider"></div>
      <ol class="steps">
        <li><h3>Consultation</h3><p>We listen to your concerns and review the documents in detail.</p></li>
        <li><h3>Legal Strategy</h3><p>We explain your rights and options and recommend the best course.</p></li>
        <li><h3>Drafting &amp; Filing</h3><p>Precise pleadings, petitions and deeds, filed in the right forum.</p></li>
        <li><h3>Representation</h3><p>Diligent appearance and argument until your matter is resolved.</p></li>
      </ol>
    </div>
  </section>

  <section class="section courts" id="courts">
    <div class="container">
      <p class="eyebrow center">Where We Appear</p>
      <h2 class="section-title light">Courts of Practice</h2>
      <div class="divider"></div>
      <div class="court-grid">
        <div class="court">
          <h3>High Court</h3>
          <p>Hon’ble High Court of Judicature at Allahabad, Lucknow Bench — writs, criminal and civil appeals, bail, revisions and PILs.</p>
        </div>
        <div class="court">
          <h3>District Courts</h3>
          <p>Civil and Sessions Courts, Family Courts and allied courts — trials, suits and all district-level proceedings.</p>
        </div>
        <div class="court">
          <h3>Revenue &amp; Tribunals</h3>
          <p>Revenue Courts, Registration offices, U.P. RERA and environmental authorities.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section latest">
    <div class="container">
      <p class="eyebrow center dark">Legal Insights</p>
      <h2 class="section-title">From the Blog</h2>
      <div class="divider"></div>
      <div class="post-grid">${sortedArticles.slice(0, 3).map((a) => articleCard(a, r)).join('')}
      </div>
      <div class="center-btn"><a href="blog/index.html" class="btn btn-navy">View All Articles</a></div>
    </div>
  </section>

  <section class="section chambers" id="chambers">
    <div class="container">
      <p class="eyebrow center dark">Visit Us</p>
      <h2 class="section-title">Our Chambers</h2>
      <div class="divider"></div>
      <div class="chamber-grid">
        <div class="chamber">
          <span class="chamber-label">Court Chamber</span>
          <h3>Chamber No. C-328, Block-G</h3>
          <p>High Court, Lucknow Bench<br>Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh</p>
        </div>
        <div class="chamber">
          <span class="chamber-label">Office Chamber</span>
          <h3>HR Legal Associates</h3>
          <p>Opp. Shia P.G. College<br>Sitapur Road, Lucknow, Uttar Pradesh</p>
          <a class="chamber-map" href="https://www.google.com/maps/search/?api=1&query=Shia+PG+College+Sitapur+Road+Lucknow" target="_blank" rel="noopener">View on map →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section faq-section">
    <div class="container narrow">
      <p class="eyebrow center dark">Questions</p>
      <h2 class="section-title">Frequently Asked Questions</h2>
      <div class="divider"></div>
      ${faqList(homeFaqs)}
    </div>
  </section>

  <section class="section contact" id="contact">
    <div class="container contact-grid">
      <div class="contact-info">
        <p class="eyebrow dark">Get in Touch</p>
        <h2 class="section-title left">Schedule a Consultation</h2>
        <div class="divider left"></div>
        <p>For appointments and enquiries, please call or message Adv. ${ADV} on any of the numbers below.</p>
        <ul class="phones">
          ${PHONES.map(([t, d]) => `<li><a href="tel:${t}"><span class="ph-icon">✆</span> ${d}</a></li>`).join('\n          ')}
        </ul>
        <a class="btn btn-whatsapp" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">Message on WhatsApp</a>
      </div>
      <div class="map-wrap">
        <iframe title="High Court Lucknow Bench location" src="https://maps.google.com/maps?q=High%20Court%20Lucknow%20Bench%20Gomti%20Nagar&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </section>`;
  return layout({
    r,
    title: `Oudh Legal Associate | Adv. ${ADV} – High Court Lucknow`,
    desc: `Oudh Legal Associate – Adv. ${ADV}, practising for over 20 years before the High Court, Lucknow Bench and District Courts in Criminal, Civil, Revenue, Family, Property/RERA and Environmental matters.`,
    active: 'home',
    body,
  });
}

// ---------- Practice ----------
function practiceIndex() {
  const r = '../';
  const body = `
${pageHero('What We Do', 'Practice Areas', `Comprehensive legal services before the High Court, Lucknow and the District Courts, led by Adv. ${ADV}.`,
    `<a href="${r}index.html">Home</a><span>/</span>Practice Areas`)}
  <section class="section practice">
    <div class="container">
      <div class="cards">${practice.map((p) => practiceCard(p, r)).join('')}
      </div>
    </div>
  </section>
${ctaBand(r)}`;
  return layout({ r, title: 'Practice Areas | Oudh Legal Associate', desc: 'Criminal, civil, revenue, family, property/RERA and environmental law services in Lucknow.', active: 'practice', body });
}

function practicePage(p) {
  const r = '../';
  const related = p.related.map((s) => bySlug[s]).filter(Boolean);
  const body = `
${pageHero('Practice Area', p.title, p.short, `<a href="${r}index.html">Home</a><span>/</span><a href="index.html">Practice Areas</a><span>/</span>${p.title}`)}
  <section class="section">
    <div class="container detail-grid">
      <div class="detail-main">
        <div class="lead-icon">${icon(p.icon)}</div>
        ${p.intro.map((t) => `<p class="lead">${t}</p>`).join('\n        ')}
        <h2 class="sub-title">Our Services</h2>
        <div class="service-grid">
          ${p.services.map(([t, d]) => `<div class="service"><h3>${t}</h3><p>${d}</p></div>`).join('\n          ')}
        </div>
        <h2 class="sub-title">Frequently Asked Questions</h2>
        ${faqList(p.faqs)}
      </div>
      <aside class="sidebar">
        <div class="side-box side-contact">
          <h3>Consult Adv. ${ADV}</h3>
          <p>Over 20 years of practice before the High Court, Lucknow and District Courts.</p>
          ${PHONES.map(([t, d]) => `<a href="tel:${t}" class="side-phone">✆ ${d}</a>`).join('\n          ')}
          <a class="btn btn-gold block" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
        <div class="side-box">
          <h3>Other Practice Areas</h3>
          <ul class="side-links">
            ${practice.filter((x) => x.slug !== p.slug).map((x) => `<li><a href="${x.slug}.html">${x.title}</a></li>`).join('\n            ')}
          </ul>
        </div>
        ${related.length ? `<div class="side-box">
          <h3>Related Articles</h3>
          <ul class="side-links">
            ${related.map((a) => `<li><a href="${r}blog/${a.slug}.html">${a.title}</a></li>`).join('\n            ')}
          </ul>
        </div>` : ''}
      </aside>
    </div>
  </section>
${ctaBand(r)}`;
  return layout({ r, title: `${p.title} Lawyer in Lucknow | Oudh Legal Associate`, desc: `${p.title} — ${p.short} Adv. ${ADV}, High Court Lucknow.`, active: 'practice', body });
}

// ---------- Blog ----------
function blogIndex() {
  const r = '../';
  const body = `
${pageHero('Legal Insights', 'Blog', 'Plain-language articles on the law that affects everyday life in Uttar Pradesh.',
    `<a href="${r}index.html">Home</a><span>/</span>Blog`)}
  <section class="section">
    <div class="container">
      <div class="post-grid">${sortedArticles.map((a) => articleCard(a, r)).join('')}
      </div>
    </div>
  </section>
${ctaBand(r)}`;
  return layout({ r, title: 'Blog | Oudh Legal Associate', desc: `Legal articles by Adv. ${ADV} on criminal, family, property, RERA and environmental law in Uttar Pradesh.`, active: 'blog', body });
}

function articlePage(a) {
  const r = '../';
  const i = sortedArticles.indexOf(a);
  const newer = sortedArticles[i - 1];
  const older = sortedArticles[i + 1];
  const area = practice.find((p) => p.title === a.category);
  const body = `
  <section class="page-hero article-hero">
    <div class="container narrow">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="${r}index.html">Home</a><span>/</span><a href="index.html">Blog</a><span>/</span>${a.category}</nav>
      <p class="eyebrow">${a.category}</p>
      <h1>${a.title}</h1>
      <p class="article-meta">By Adv. ${ADV} &nbsp;·&nbsp; ${fmtDate(a.date)} &nbsp;·&nbsp; ${readTime(a.body)}</p>
    </div>
  </section>
  <section class="section article-section">
    <div class="container narrow">
      <article class="prose">
        ${a.body.trim()}
        <p class="article-note">This article is for general information only and is not legal advice. The law may change, and outcomes depend on the facts of each case. Please consult an advocate about your specific situation.</p>
      </article>
      <div class="author-box">
        <div class="author-avatar">⚖</div>
        <div>
          <strong>Adv. ${ADV}</strong>
          <p>Advocate with over 20 years of practice before the High Court, Lucknow Bench and the District Courts.${area ? ` Learn more about our <a href="${r}practice/${area.slug}.html">${area.title}</a> practice.` : ''}</p>
        </div>
      </div>
      <nav class="post-nav">
        ${older ? `<a href="${older.slug}.html" class="prev"><small>← Previous</small>${older.title}</a>` : '<span></span>'}
        ${newer ? `<a href="${newer.slug}.html" class="next"><small>Next →</small>${newer.title}</a>` : '<span></span>'}
      </nav>
    </div>
  </section>
${ctaBand(r)}`;
  return layout({ r, title: `${a.title} | Oudh Legal Associate`, desc: a.excerpt, active: 'blog', body });
}

// ---------- Write ----------
function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('wrote', rel);
}

write('index.html', home());
write('practice/index.html', practiceIndex());
practice.forEach((p) => write(`practice/${p.slug}.html`, practicePage(p)));
write('blog/index.html', blogIndex());
articles.forEach((a) => write(`blog/${a.slug}.html`, articlePage(a)));
