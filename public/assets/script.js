// Shared header/footer/widgets for IT World International
(function () {
  const NAV = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about.html' },
    { name: 'Services', href: '/services.html' },
    { name: 'Products', href: '/products.html' },
    { name: 'Blog', href: '/blog.html' },
    { name: 'Careers', href: '/careers.html' },
    { name: 'Contact', href: '/contact.html' },
  ];

  const PHONE = '919532398715';
  const WA_MSG = 'Hello! I am interested in your services. Please share more information.';
  const MAIL_URL = 'https://mail.hostinger.com/';

  function currentPath() {
    const p = window.location.pathname;
    if (p === '/' || p.endsWith('/index.html')) return '/';
    return p;
  }

  function header() {
    const path = currentPath();
    const links = NAV.map(n => `<a href="${n.href}" class="${n.href === path ? 'active' : ''}">${n.name}</a>`).join('');
    return `
      <div class="topbar">
        <div class="container">
          <div class="info">
            <a href="tel:+919532398715">📞 +91 95323 98715</a>
            <a href="mailto:sales@itworldinternational.com">✉ sales@itworldinternational.com</a>
            <a href="${MAIL_URL}" target="_blank" rel="noopener">📧 Mail Login</a>
          </div>
          <div class="socials">
            <a href="https://facebook.com/itworldinternational" target="_blank" rel="noopener">Facebook</a>
            <a href="https://instagram.com/itworldinternational" target="_blank" rel="noopener">Instagram</a>
            <a href="https://linkedin.com/company/itworldinternational" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>
      <header class="site-header">
        <div class="container nav">
          <a href="/" class="brand">
            <span class="brand-logo">IT</span>
            <span class="brand-text"><strong>IT World</strong><span>International</span></span>
          </a>
          <nav class="nav-links" id="navLinks">${links}</nav>
          <div class="nav-cta">
            <a href="${MAIL_URL}" target="_blank" rel="noopener" class="btn btn-mail" title="Login to Mail">📧 Mail</a>
            <a href="/contact.html" class="btn btn-primary">Get Quote</a>
            <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>
    `;
  }

  function footer() {
    const year = new Date().getFullYear();
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand" style="margin-bottom:1rem;">
                <span class="brand-logo">IT</span>
                <span class="brand-text"><strong style="color:#fff">IT World</strong><span>International</span></span>
              </div>
              <p style="color:#94a3b8">Empowering businesses with cutting-edge tech: CCTV, Solar, Software, Cloud & Web. Delivering excellence since day one.</p>
              <div class="footer-socials">
                <a href="https://facebook.com/itworldinternational" target="_blank" rel="noopener" aria-label="Facebook">f</a>
                <a href="https://instagram.com/itworldinternational" target="_blank" rel="noopener" aria-label="Instagram">◎</a>
                <a href="https://linkedin.com/company/itworldinternational" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
                <a href="https://twitter.com/itworldintl" target="_blank" rel="noopener" aria-label="Twitter">𝕏</a>
                <a href="https://youtube.com/@itworldinternational" target="_blank" rel="noopener" aria-label="YouTube">▶</a>
              </div>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>${NAV.map(n => `<li><a href="${n.href}">${n.name}</a></li>`).join('')}</ul>
            </div>
            <div>
              <h4>Services</h4>
              <ul>
                <li><a href="/services.html">CCTV Installation</a></li>
                <li><a href="/services.html">Solar Energy</a></li>
                <li><a href="/services.html">Software Development</a></li>
                <li><a href="/services.html">Web Design</a></li>
                <li><a href="/services.html">Cloud Computing</a></li>
                <li><a href="/services.html">Digital Marketing</a></li>
              </ul>
            </div>
            <div>
              <h4>Get in Touch</h4>
              <ul>
                <li>📞 <a href="tel:+919532398715">+91 95323 98715</a></li>
                <li>📞 <a href="tel:+919506309320">+91 95063 09320</a></li>
                <li>✉ <a href="mailto:sales@itworldinternational.com">sales@itworldinternational.com</a></li>
                <li>📍 DB Super Market, Sultanpur, UP 228001, India</li>
                <li style="margin-top:1rem"><a href="${MAIL_URL}" target="_blank" rel="noopener" class="btn btn-mail" style="padding:.6rem 1rem;font-size:.85rem">📧 Mail Login</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">© ${year} IT World International. All rights reserved.</div>
        </div>
      </footer>
    `;
  }

  function whatsapp() {
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(WA_MSG)}`;
    return `
      <div class="wa-widget">
        <div class="wa-panel" id="waPanel">
          <div class="wa-head">
            <div style="width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center;font-size:1.4rem">💬</div>
            <div><strong>IT World International</strong><small>Typically replies within minutes</small></div>
          </div>
          <div class="wa-body"><div class="wa-bubble">👋 Hi there! How can we help you today? Tap below to start a chat on WhatsApp.</div></div>
          <div class="wa-foot"><a href="${url}" target="_blank" rel="noopener">💬 Start Chat on WhatsApp</a></div>
        </div>
        <button class="wa-btn" id="waBtn" aria-label="Open WhatsApp chat">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.3-.6-.4M12 22a10 10 0 0 1-5.1-1.4L2 22l1.4-4.8A10 10 0 1 1 12 22m0-18a8 8 0 0 0-7 12l.5.8-.8 2.9 3-.8.8.5A8 8 0 1 0 12 4"/></svg>
        </button>
      </div>
    `;
  }

  function init() {
    const h = document.getElementById('site-header');
    const f = document.getElementById('site-footer');
    if (h) h.innerHTML = header();
    if (f) f.innerHTML = footer();
    document.body.insertAdjacentHTML('beforeend', whatsapp());
    document.body.insertAdjacentHTML('afterbegin', '<div id="loader"><div class="loader-ring"></div></div><div id="scrollProgress"></div><div id="cursorGlow"></div>');
    document.body.insertAdjacentHTML('beforeend', '<button id="toTop" aria-label="Back to top">↑</button>');

    window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hidden'), 300));
    setTimeout(() => { const l = document.getElementById('loader'); if (l) l.classList.add('hidden'); }, 1800);

    const prog = document.getElementById('scrollProgress');
    const toTop = document.getElementById('toTop');
    window.addEventListener('scroll', () => {
      const d = document.documentElement;
      prog.style.width = ((d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100) + '%';
      toTop.classList.toggle('visible', d.scrollTop > 500);
    });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const glow = document.getElementById('cursorGlow');
    window.addEventListener('mousemove', (e) => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

    document.querySelectorAll('.btn-primary, .btn-mail').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width/2)*.2}px, ${(e.clientY - r.top - r.height/2)*.2}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    document.querySelectorAll('.card, .company-card').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(1000px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-6px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });

    // Mobile menu
    const toggle = document.getElementById('menuToggle');
    const links = document.getElementById('navLinks');
    if (toggle) toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('mobile-open');
    });

    // WhatsApp panel
    const waBtn = document.getElementById('waBtn');
    const waPanel = document.getElementById('waPanel');
    waBtn.addEventListener('click', () => waPanel.classList.toggle('open'));

    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(r => io.observe(r));

    // Animated counters
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count;
      const co = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          let n = 0; const step = Math.max(1, Math.ceil(target / 60));
          const t = setInterval(() => { n += step; if (n >= target) { n = target; clearInterval(t); } el.textContent = n + (el.dataset.suffix || ''); }, 25);
          co.unobserve(el);
        });
      }, { threshold: .5 });
      co.observe(el);
    });

    // Contact form
    const cf = document.getElementById('contactForm');
    if (cf) cf.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(cf);
      const msg = `Name: ${data.get('name')}%0AEmail: ${data.get('email')}%0APhone: ${data.get('phone')}%0AService: ${data.get('service')}%0AMessage: ${data.get('message')}`;
      window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank');
      cf.reset();
      document.getElementById('formStatus').textContent = '✓ Thank you! Redirecting you to WhatsApp to complete your message.';
    });

    // Newsletter
    const nf = document.getElementById('newsletterForm');
    if (nf) nf.addEventListener('submit', (e) => {
      e.preventDefault();
      nf.querySelector('button').textContent = '✓ Subscribed';
      nf.reset();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
