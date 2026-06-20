/* =============================================
   HARISHA JINDAL PORTFOLIO — projects.js
   Static version — no backend, no localStorage
   To add a new project: add an entry to the
   PROJECTS array and create its HTML page.
   ============================================= */

const PROJECTS = [
  {
    title:    'Kshitij 2.0',
    category: 'event',
    tag:      'Event Branding',
    desc:     'JIIT Sports Meet — evolved visual system with a bolder, more energetic direction.',
    cover:    '../images/logo_kshitij.png',
    icon:     '⚡',
    url:      'projects/kshitij-2.html'
  },
  {
    title:    'CRAVE.',
    category: 'branding',
    tag:      'Digital Design',
    desc:     'A modern food & beverage brand concept featuring a cohesive social media ecosystem, menu design, campaign creatives, and a bold visual identity built for Gen-Z audiences.',
    cover:    '../images/logo_crave.png',
    icon:     '🍕',
    url:      'projects/Crave..html'
},
{
    title:    'BRAND KITS',
    category: 'branding',
    tag:      'Visual Identity',
    desc:     'Comprehensive branding projects showcasing visual identity design, packaging systems, social media creatives, brand guidelines, and marketing assets developed across multiple industries.',
    cover:    '../images/Brandkits.png',
    icon:     '✨',
    url:      'projects/brand_kits.html'
},
];

/* ---- STATE ---- */
let activeFilter = 'all';

/* ---- RENDER ---- */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const list = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  grid.innerHTML = list.map((p, i) => {
    const img = p.cover
      ? `<img class="project-img" src="${p.cover}" alt="${p.title}" loading="lazy"/>`
      : `<div class="project-img-placeholder">${p.icon}</div>`;

    return `
      <a class="project-card reveal-up" href="${p.url}"
         data-category="${p.category}"
         style="text-decoration:none;animation-delay:${i * 0.08}s">
        <div style="overflow:hidden">${img}</div>
        <div class="project-body">
          <p class="project-tag">${p.tag}</p>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc}</p>
          <span class="card-view-link">View Project <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </a>`;
  }).join('');

  /* re-observe new cards for scroll reveal */
  grid.querySelectorAll('.reveal-up').forEach(el => {
    revealObserver && revealObserver.observe(el);
  });
}

/* ---- FILTERS ---- */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initFilters();
});