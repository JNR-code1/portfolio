/* =========================================================
   1 Settings & your content   2 Slider & navigation
   3 Projects & modal          4 Contact form, theme, menu
   ========================================================= */

/* ---------- 1. FILL THESE IN ---------- */
const CONFIG = {
  email: '',                       // e.g. 'you@email.com' (needed for the contact form and Email button)
  links: { youtube: '', facebook: '', github: '', linkedin: '' },   // your profile URLs
  autoPlay: false,                  // false = slides never change by themselves
  autoPlayMs: 10000
};

// Your projects. Pictures go in images/<id>.jpg. For a video, put the file path in "video".
// For web projects add a "date" (optional) and "demo" and "source" URLs. Buttons only appear when a URL is filled in.
const PROJECTS = [
  { id: 'travel-vlog',      type: 'video',  title: 'Travel Vlog',          desc: 'Add your project description.', tools: ['Add your editing tools'], video: '' },
  { id: 'gaming-highlights', type: 'video',  title: 'Gaming Highlights',    desc: 'Add your project description.', tools: ['Add your editing tools'], video: '' },
  { id: 'cinematic-edit',   type: 'video',  title: 'Cinematic Edit',       desc: 'Add your project description.', tools: ['Add your editing tools'], video: '' },
  { id: 'portfolio-website', type: 'web',    title: 'Portfolio Website',    desc: 'Add your project description.', tools: ['Add technologies used'], date: '', demo: '', source: '' },
  { id: 'management-system', type: 'web',    title: 'Management System',    desc: 'Add your project description.', tools: ['Add technologies used'], date: '', demo: '', source: '' },
  { id: 'web-applications', type: 'web',    title: 'Web Applications',     desc: 'Add your project description.', tools: ['Add technologies used'], date: '', demo: '', source: '' },
  { id: 'poster-design',    type: 'design', title: 'Poster Design',        desc: 'Add your project description.', tools: ['Add design category'] },
  { id: 'logo-design',      type: 'design', title: 'Logo Design',          desc: 'Add your project description.', tools: ['Add design category'] },
  { id: 'social-graphics',  type: 'design', title: 'Social Media Graphics', desc: 'Add your project description.', tools: ['Add design category'] }
];

const ICON = { video: 'fa-clapperboard', web: 'fa-code', design: 'fa-paintbrush' };
const LABEL = { video: 'Video Editing', web: 'Web Development', design: 'Graphic Design' };
const CHIP_LABEL = { video: 'Tools used', web: 'Technologies', design: 'Design category' };
const MEDIA_HINT = { video: 'Video coming soon', web: 'Website screenshot coming soon', design: 'Artwork coming soon' };

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const byId = (id) => PROJECTS.find((p) => p.id === id);

function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.append(el);
  setTimeout(() => el.remove(), 3200);
}


/* ---------- 2. SLIDER & NAVIGATION ---------- */
const slides = $$('.slide');
const dots = $$('.dots i');
let currentSlide = 0;
let autoTimer;

function showSlide(number) {
  currentSlide = (number + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('on', i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle('on', i === currentSlide));
  document.body.dataset.tone = slides[currentSlide].dataset.tone;   // changes accent colors
  document.body.dataset.view = slides[currentSlide].dataset.key;     // decides which project groups show
  setActiveNav();
}

function startAutoPlay() {
  clearInterval(autoTimer);
  if (CONFIG.autoPlay) autoTimer = setInterval(() => showSlide(currentSlide + 1), CONFIG.autoPlayMs);
}

// Highlight the sidebar item for what the visitor is looking at
const PAGES = ['about', 'projects', 'contact'];

function setActiveNav() {
  const view = document.body.dataset.view;
  $$('.pill').forEach((pill) => {
    const on = pill.dataset.page
      ? pill.dataset.page === view
      : !PAGES.includes(view) && Number(pill.dataset.go) === currentSlide;
    pill.classList.toggle('on', on);
  });
}

function showPage(name) {
  document.body.dataset.view = name;
  window.scrollTo({ top: 0 });
  setActiveNav();
}
function closeMenu() {
  $('#sidebar').classList.remove('open');
  $('#scrim').classList.remove('show');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
}

$('.arrow.l').onclick = () => { showSlide(currentSlide - 1); startAutoPlay(); };
$('.arrow.r').onclick = () => { showSlide(currentSlide + 1); startAutoPlay(); };
dots.forEach((dot, i) => { dot.onclick = () => { showSlide(i); startAutoPlay(); }; });

// Anything with data-go="n" opens slide n and scrolls up to the hero (logo goes home)
$$('[data-go]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    showSlide(Number(el.dataset.go));
    startAutoPlay();
    closeMenu();
    $('#hero').scrollIntoView({ behavior: 'smooth' });
  });
});

// Sidebar items for About / Projects / Contact
$$('[data-page]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(el.dataset.page);
    closeMenu();
  });
});



/* ---------- 3. PROJECTS & MODAL ---------- */
// "Featured Works" gallery: shown when Web Development is selected
function renderWorks(type, targetId) {
  const list = PROJECTS.filter((p) => p.type === type);
  $('#' + targetId).innerHTML = `<h4 class="works-title">Projects</h4>
    <p class="works-sub">A showcase of my recent work.</p>
    <div class="works-grid">${list.map((p) => `
      <article class="folder" data-project="${p.id}">
        <div class="folder-head">
          <div class="folder-tab"><span class="dot"></span><b>${p.title}</b></div>
          <i class="fa-solid fa-arrow-up-right-from-square fext"></i>
        </div>
        <div class="folder-body">
          <div class="fimg"><i class="fa-solid ${ICON[p.type]}"></i><img src="images/${p.id}.jpg" alt="${p.title} screenshot" onerror="this.remove()"></div>
          <h5>${p.title}</h5>
          <p>${p.desc}</p>
          <button class="fbtn"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Project <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </article>`).join('')}</div>`;
}

// Web projects as stacked folder-tab cards (shown on Home) (card 1, 2, 3 ...)
const TAB_COLORS = ['#3b82f6', '#8b5cf6', '#6366f1'];

function renderStack(type, targetId) {
  const list = PROJECTS.filter((p) => p.type === type);
  $('#' + targetId).innerHTML = list.map((p, i) => `
    <article class="pcard" style="--i:${i}; --c:${TAB_COLORS[i % TAB_COLORS.length]}">
      <span class="ptab">✦ PROJECT ${String(i + 1).padStart(2, '0')}</span>
      <div class="ptext">
        ${p.date ? `<span class="pdate">● ${p.date}</span>` : ''}
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <button class="plink" data-project="${p.id}">View project ↗</button>
      </div>
      <div class="pframe"><div class="pimg">
        <i class="fa-solid ${ICON[p.type]}"></i>
        <img src="images/${p.id}.jpg" alt="${p.title} screenshot" onerror="this.remove()">
      </div></div>
    </article>`).join('');
}
// Showcase (text on the left, rotating cards on the right) for Video Editing and Graphic Design
function renderShowcase(type, rootId, label) {
  const list = PROJECTS.filter((p) => p.type === type);
  const root = $('#' + rootId);
  if (!list.length || !root) return;
  const maxShown = type === 'design' ? 2 : 1;
  const centerIcon = type === 'video' ? 'fa-play' : ICON[type];
  let index = 0;

  root.innerHTML = `
    <div class="vinfo">
      <span class="vpill"><span class="dot"></span> ${label}</span>
      <h4></h4>
      <p></p>
      <button class="fbtn"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Project <i class="fa-solid fa-arrow-right"></i></button>
    </div>
    <div class="vstage">
      <button class="varrow l" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>
      <div class="vcards">${list.map((p, k) => `
        <div class="vcard" data-k="${k}"><i class="fa-solid ${centerIcon}"></i><img src="images/${p.id}.jpg" alt="${p.title}" onerror="this.remove()"></div>`).join('')}
      </div>
      <button class="varrow r" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
    </div>
    <div class="vdots">${list.map((p, k) => `<i data-k="${k}"></i>`).join('')}</div>`;

  const cards = $$('.vcard', root);
  const dots = $$('.vdots i', root);
  const openBtn = $('.fbtn', root);

  function set(i) {
    const n = list.length;
    index = (i + n) % n;
    cards.forEach((card, k) => {
      let o = (((k - index) % n) + n) % n;
      if (o > n / 2) o -= n;
      const a = Math.abs(o);
      card.style.setProperty('--o', o);
      card.style.setProperty('--a', a);
      card.style.zIndex = 10 - a;
      card.style.opacity = a > maxShown ? 0 : 1;
      card.style.pointerEvents = a > maxShown ? 'none' : 'auto';
      card.classList.toggle('on', o === 0);
    });
    dots.forEach((dot, k) => dot.classList.toggle('on', k === index));
    const p = list[index];
    const words = p.title.split(' ');
    const accent = words.splice(words.length > 2 ? -2 : -1);
    $('h4', root).innerHTML = `${words.join(' ')} <span>${accent.join(' ')}</span>`;
    $('p', root).textContent = p.desc;
    openBtn.dataset.project = p.id;
  }

  $('.varrow.l', root).onclick = () => set(index - 1);
  $('.varrow.r', root).onclick = () => set(index + 1);
  dots.forEach((dot) => { dot.onclick = () => set(Number(dot.dataset.k)); });
  cards.forEach((card) => {
    card.onclick = () => {
      const k = Number(card.dataset.k);
      if (k === index) openProject(list[k].id);
      else set(k);
    };
  });
  set(0);
}
  
const modal = $('#modal');
let lastFocus;

function openProject(id) {
  const p = byId(id);
  const media = $('#m-media');
  const showEmpty = () => {
    media.innerHTML = `<div class="m-empty"><i class="fa-solid ${ICON[p.type]}"></i><span>${MEDIA_HINT[p.type]}</span></div>`;
  };
  media.innerHTML = '';
  if (p.video) {
    const video = document.createElement('video');
    video.controls = true;
    video.src = p.video;
    video.onerror = showEmpty;
    media.append(video);
  } else {
    const img = new Image();
    img.alt = p.title;
    img.onerror = showEmpty;
    img.src = `images/${p.id}.jpg`;
    media.append(img);
  }
  $('#m-cat').textContent = LABEL[p.type];
  $('#m-title').textContent = p.title;
  $('#m-desc').textContent = p.desc;
  $('#m-chips').innerHTML = `<small>${CHIP_LABEL[p.type]}:</small>` + p.tools.map((t) => `<span>${t}</span>`).join('');
  $('#m-links').innerHTML =
    (p.demo ? `<a class="btn primary" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>` : '') +
    (p.source ? `<a class="btn" href="${p.source}" target="_blank" rel="noopener">Source Code</a>` : '');

  lastFocus = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#modal-close').focus();
}

function closeProject() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  $$('video', modal).forEach((v) => v.pause());
  if (lastFocus) lastFocus.focus();
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-project]');
  if (card) openProject(card.dataset.project);
});
$('#modal-close').onclick = closeProject;
modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });   // click outside
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeProject(); });


/* ---------- 4. SOCIALS, CONTACT FORM, THEME, MOBILE MENU ---------- */
$$('[data-social]').forEach((el) => {
  const key = el.dataset.social;
  const url = key === 'email' ? (CONFIG.email ? 'mailto:' + CONFIG.email : '') : CONFIG.links[key];
  if (url) {
    // Real link: opens its URL in a new tab
    el.href = url;
    if (key !== 'email') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
  } else {
    // Not filled in yet: remind the owner instead of doing nothing
    el.addEventListener('click', (e) => {
      e.preventDefault();
      toast(`Add your ${key} ${key === 'email' ? 'address' : 'link'} in CONFIG (script.js).`);
    });
  }
});

$('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const status = $('#form-status');
  const value = (name) => form.elements[name].value.trim();
  const fail = (message) => { status.textContent = message; status.className = 'form-status error'; };

  if (!value('name') || !value('subject') || !value('message')) return fail('Please fill in your name, subject and message.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) return fail('Please enter a valid email address.');
  if (!CONFIG.email) return fail('Sending is not set up yet. The owner needs to add an email in CONFIG (script.js).');

  // No backend: this opens the visitor's email app with the message ready to send.
  const body = `${value('message')}\n\nFrom: ${value('name')} (${value('email')})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(value('subject'))}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Your email app should open. Press Send there to deliver your message.';
  status.className = 'form-status ok';
});

// Dark / light theme
const themeIcon = $('#theme-toggle i');
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  try { localStorage.setItem('theme', theme); } catch (e) {}
}
$('#theme-toggle').onclick = () => {
  setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
};

// Mobile menu
$('#menu-btn').onclick = () => {
  $('#sidebar').classList.add('open');
  $('#scrim').classList.add('show');
  $('#menu-btn').setAttribute('aria-expanded', 'true');
};
$('#scrim').onclick = closeMenu;
$('#sidebar-close').onclick = closeMenu;
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });


/* ---------- START ---------- */
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(savedTheme);
renderStack('web', 'stack-web');
renderWorks('web', 'works-web');
renderShowcase('video', 'vshow', 'Video Editing');
renderShowcase('design', 'gshow', 'Graphic Design');
showSlide(0);
startAutoPlay();