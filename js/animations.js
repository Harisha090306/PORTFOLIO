
function animateCounter(el, target, duration = 1500) {
  const start   = performance.now();
  const initial = 0;

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(initial + (target - initial) * eased);
    el.textContent = current + (el.dataset.suffix || '+');
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* Observe stat numbers */
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const numEl = entry.target.querySelector('.stat-num');
    if (!numEl) return;
    const text   = numEl.textContent;
    const number = parseInt(text.replace(/\D/g, ''), 10);
    numEl.dataset.suffix = text.includes('+') ? '+' : '';
    animateCounter(numEl, number);
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(el => statObserver.observe(el));

/* ---- TILT EFFECT ON PROJECT CARDS ---- */
function initTilt() {
  document.addEventListener('mouseover', e => {
    const card = e.target.closest('.project-card');
    if (!card) return;

    card.addEventListener('mousemove', onTiltMove);
    card.addEventListener('mouseleave', onTiltLeave);
  });
}

function onTiltMove(e) {
  const card  = e.currentTarget;
  const rect  = card.getBoundingClientRect();
  const cx    = rect.left + rect.width  / 2;
  const cy    = rect.top  + rect.height / 2;
  const rx    = ((e.clientY - cy) / (rect.height / 2)) * 6;
  const ry    = ((e.clientX - cx) / (rect.width  / 2)) * -6;
  card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
}

function onTiltLeave(e) {
  const card = e.currentTarget;
  card.style.transform = '';
  card.removeEventListener('mousemove', onTiltMove);
  card.removeEventListener('mouseleave', onTiltLeave);
}

/* ---- STAGGER CHILDREN ON REVEAL ---- */
function staggerReveal(parentSelector, childSelector, delay = 80) {
  const parents = document.querySelectorAll(parentSelector);
  parents.forEach(parent => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const children = parent.querySelectorAll(childSelector);
        children.forEach((child, i) => {
          setTimeout(() => {
            child.style.opacity   = '1';
            child.style.transform = 'translateY(0)';
          }, i * delay);
        });
        obs.unobserve(parent);
      });
    }, { threshold: 0.1 });
    obs.observe(parent);
  });
}

/* ---- GLITCH TEXT EFFECT (hover on hero name) ---- */
function initGlitch() {
  const heroName = document.querySelector('.hero-name');
  if (!heroName) return;

  const original = heroName.textContent;
  const chars    = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%';

  heroName.addEventListener('mouseenter', () => {
    let iterations = 0;
    const interval = setInterval(() => {
      heroName.querySelectorAll('span').forEach(span => {
        if (span.classList.contains('hero-name-italic')) {
          span.textContent = Array.from('Jindal').map((char, i) =>
            i < iterations
              ? 'Jindal'[i]
              : chars[Math.floor(Math.random() * chars.length)]
          ).join('');
        }
      });
      if (iterations >= 6) {
        clearInterval(interval);
        heroName.querySelector('.hero-name-italic').textContent = 'Jindal';
      }
      iterations += 0.4;
    }, 40);
  });
}

/* ---- RIPPLE EFFECT ON BUTTONS ---- */
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;
        width:${size}px; height:${size}px;
        left:${x}px; top:${y}px;
        background:rgba(255,255,255,0.2);
        border-radius:50%;
        transform:scale(0);
        animation:rippleAnim 0.6s linear;
        pointer-events:none;
      `;

      if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
          @keyframes rippleAnim {
            to { transform: scale(2.5); opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }

      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

/* ---- SECTION PROGRESS BAR ---- */
function initProgressBar() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed; top:0; left:0; height:2px; width:0%;
    background:linear-gradient(90deg,#e8527a,#ff8fab);
    z-index:9999; transition:width 0.1s;
    pointer-events:none;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const doc    = document.documentElement;
    const total  = doc.scrollHeight - doc.clientHeight;
    const pct    = (window.scrollY / total) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ---- FLOATING PARTICLES (subtle hero bg) ---- */
function initParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 4 + 2;
    dot.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:rgba(232,82,122,${Math.random() * 0.3 + 0.1});
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation:floatDot ${6 + Math.random() * 8}s ${Math.random() * 4}s ease-in-out infinite alternate;
      pointer-events:none;
      z-index:0;
    `;
    hero.querySelector('.hero-bg').appendChild(dot);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatDot {
      from { transform: translate(0,0); opacity:0.4; }
      to   { transform: translate(${Math.random()*40-20}px, ${Math.random()*40-20}px); opacity:0.8; }
    }
  `;
  document.head.appendChild(style);
}

/* ---- INIT ALL ---- */
document.addEventListener('DOMContentLoaded', () => {
  initTilt();
  initGlitch();
  initRipple();
  initProgressBar();
  initParticles();
  staggerReveal('.skills-grid', '.skill-card');
});