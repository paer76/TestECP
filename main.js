/* ═══════════════════════════════════════
   LUMINA — main.js
   ═══════════════════════════════════════ */

/* ── Navbar scroll state ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Hamburger / mobile menu ── */
const hamburger  = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Active nav link + nav CTA color tracking ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
const navCta    = document.querySelector('.nav-cta');

const sectionThemes = {
  'accueil':        { c0: 'rgba(45,182,171,0.95)',  c1: 'rgba(30,142,132,0.93)',  c2: 'rgba(22,117,110,0.92)',  c3: 'rgba(29,94,115,0.93)',  c4: 'rgba(22,72,97,0.95)',  glow: 'rgba(29,144,135,0.30)',   border: 'rgba(255,255,255,0.55)' },
  'intro':          { c0: 'rgba(45,182,171,0.95)',  c1: 'rgba(30,142,132,0.93)',  c2: 'rgba(22,117,110,0.92)',  c3: 'rgba(29,94,115,0.93)',  c4: 'rgba(22,72,97,0.95)',  glow: 'rgba(29,144,135,0.30)',   border: 'rgba(255,255,255,0.55)' },
  'pour-qui':       { c0: 'rgba(65,125,214,0.95)', c1: 'rgba(54,101,178,0.93)',  c2: 'rgba(43,79,142,0.92)',  c3: 'rgba(33,62,120,0.93)',   c4: 'rgba(25,47,94,0.95)',   glow: 'rgba(57,106,183,0.30)',   border: 'rgba(255,255,255,0.55)' },
  'accompagnement': { c0: 'rgba(205,162,92,0.95)', c1: 'rgba(184,135,66,0.93)', c2: 'rgba(147,110,60,0.92)',  c3: 'rgba(123,90,45,0.93)',  c4: 'rgba(98,69,33,0.95)',  glow: 'rgba(199,152,77,0.30)',  border: 'rgba(255,255,255,0.55)' },
  'equipes':        { c0: 'rgba(45,182,171,0.95)',  c1: 'rgba(30,142,132,0.93)',  c2: 'rgba(22,117,110,0.92)',  c3: 'rgba(29,94,115,0.93)',  c4: 'rgba(22,72,97,0.95)',  glow: 'rgba(29,144,135,0.30)',   border: 'rgba(255,255,255,0.55)' },
  'a-propos':       { c0: 'rgba(205,162,92,0.95)', c1: 'rgba(184,135,66,0.93)', c2: 'rgba(147,110,60,0.92)',  c3: 'rgba(123,90,45,0.93)',  c4: 'rgba(98,69,33,0.95)',  glow: 'rgba(199,152,77,0.30)',  border: 'rgba(255,255,255,0.55)' },
  'approche':       { c0: 'rgba(65,125,214,0.95)', c1: 'rgba(54,101,178,0.93)',  c2: 'rgba(43,79,142,0.92)',  c3: 'rgba(33,62,120,0.93)',   c4: 'rgba(25,47,94,0.95)',   glow: 'rgba(57,106,183,0.30)',   border: 'rgba(255,255,255,0.55)' },
  'rendez-vous':    { c0: 'rgba(45,182,171,0.95)',  c1: 'rgba(30,142,132,0.93)',  c2: 'rgba(22,117,110,0.92)',  c3: 'rgba(29,94,115,0.93)',  c4: 'rgba(22,72,97,0.95)',  glow: 'rgba(29,144,135,0.30)',   border: 'rgba(255,255,255,0.55)' },
};

function applyNavTheme(id) {
  const t = sectionThemes[id];
  if (!t || !navCta) return;
  navCta.style.setProperty('--btn-c0', t.c0);
  navCta.style.setProperty('--btn-c1', t.c1);
  navCta.style.setProperty('--btn-c2', t.c2);
  navCta.style.setProperty('--btn-c3', t.c3);
  navCta.style.setProperty('--btn-c4', t.c4);
  navCta.style.setProperty('--btn-glow', t.glow);
  navCta.style.setProperty('--btn-border', t.border);
}

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
      applyNavTheme(entry.target.id);
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

/* ── Hero entrance (GSAP, fast like cristal) ── */
const heroTl = gsap.timeline({ delay: 0.025 });
heroTl
  .to('.hero-eyebrow',    { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0)
  .to('#hero-content h1', { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.05)
  .to('.hero-lead',       { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.10)
  .to('.hero-btns',       { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, 0.14);

/* ── IntersectionObserver: fade-up / fade-in / card animations ── */
const animObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.fade-up, .fade-in, .situation-card, .acc-item, .approach-step, .price-card'
).forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.011}s`;
  animObserver.observe(el);
});

/* ── Cursor-tracked shine on ALL .btn-aqua elements ── */
function attachShine(btn) {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    btn.style.setProperty('--shine-x', `${x}%`);
    btn.style.setProperty('--shine-y', `${y}%`);
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.setProperty('--shine-x', '50%');
    btn.style.setProperty('--shine-y', '22%');
  });
}

document.querySelectorAll('.btn-aqua').forEach(attachShine);

/* ── Contact form (Formspree async) ── */
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.style.display = 'none';
        success.style.display = 'block';
      } else {
        throw new Error();
      }
    } catch {
      btn.textContent = 'Erreur — réessayez';
      btn.disabled = false;
      setTimeout(() => { btn.textContent = original; }, 3000);
    }
  });
}
