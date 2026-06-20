/* =============================================
   HARISHA JINDAL PORTFOLIO — main.js
   ============================================= */

/* ---- LOADER ---- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);
    initHeroReveal();
  }, 2000);
});

/* ---- CUSTOM CURSOR ---- */
const cursor       = document.getElementById('cursor');
const cursorFollow = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (cursor) { cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
});

(function animateCursor() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  if (cursorFollow) {
    cursorFollow.style.left = fx + 'px';
    cursorFollow.style.top  = fy + 'px';
  }
  requestAnimationFrame(animateCursor);
})();

document.querySelectorAll('a, button, .filter-btn, .project-card, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor?.classList.add('hovered');
    cursorFollow?.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursor?.classList.remove('hovered');
    cursorFollow?.classList.remove('hovered');
  });
});

/* ---- NAV SCROLL ---- */
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  nav?.classList.toggle('scrolled', scrollY > 50);
  if (scrollY > lastScroll && scrollY > 100) {
    nav.style.transform = 'translateY(-100%)';
  } else {
    nav.style.transform = 'translateY(0)';
  }
  lastScroll = scrollY;
  highlightNav();
}, { passive: true });

function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollMid = window.scrollY + window.innerHeight / 2;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', scrollMid >= sec.offsetTop && scrollMid < sec.offsetTop + sec.offsetHeight);
  });
}

/* ---- MOBILE MENU ---- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

hamburger?.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu?.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
    hamburger?.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ---- TYPEWRITER (homepage only) ---- */
const typedEl = document.getElementById('typed');
if (typedEl) {
  const roles = ['Graphic Designer', 'Creative Head', 'Brand Storyteller', 'Visual Artist', 'UI Enthusiast'];
  let roleIdx = 0, charIdx = 0, deleting = false;

  function typeWriter() {
    const role  = roles[roleIdx];
    const speed = deleting ? 60 : 110;
    typedEl.textContent = role.substring(0, charIdx);
    if (!deleting && charIdx === role.length) {
      setTimeout(() => { deleting = true; typeWriter(); }, 2000);
      return;
    }
    if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
    charIdx += deleting ? -1 : 1;
    setTimeout(typeWriter, speed);
  }
  setTimeout(typeWriter, 2500);
}

/* ---- SCROLL REVEAL ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

function observeReveal() {
  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    if (!el.closest('.hero-content')) revealObserver.observe(el);
  });
}

function initHeroReveal() {
  document.querySelectorAll('.hero-content .reveal-up').forEach(el => el.classList.add('visible'));
  observeReveal();
}

/* On project pages there's no loader, so run reveal immediately */
if (!document.getElementById('loader')) {
  observeReveal();
  /* also mark hero-content items visible if present */
  document.querySelectorAll('.hero-content .reveal-up').forEach(el => el.classList.add('visible'));
}

/* ---- SKILL BAR ANIMATION ---- */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-grid').forEach(el => skillObserver.observe(el));

/* ---- MAGNETIC BUTTONS ---- */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width  / 2) * 0.25;
    const dy = (e.clientY - rect.top  - rect.height / 2) * 0.25;
    btn.style.transform = `translate(${dx}px,${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});

/* ---- CONTACT FORM — handled by Formspree Ajax SDK ---- */
/* No JS needed here — formspree('initForm') in index.html does it all */

/* ---- SMOOTH ANCHOR SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ---- PARALLAX BLOBS ---- */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const b1 = document.querySelector('.blob1');
  const b2 = document.querySelector('.blob2');
  if (b1) b1.style.transform = `translateY(${y * 0.15}px)`;
  if (b2) b2.style.transform = `translateY(${-y * 0.1}px)`;
}, { passive: true });