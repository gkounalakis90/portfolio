/* ---------- Year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Nav behaviour ---------- */
const nav = document.getElementById('nav');
const toggle = nav.querySelector('.nav__toggle');
const links = nav.querySelectorAll('.nav__links a');

const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 24);

  // Dark-section awareness for nav color
  const darkSection = document.querySelector('.section--dark');
  if (darkSection) {
    const r = darkSection.getBoundingClientRect();
    const overlap = r.top < 64 && r.bottom > 64;
    nav.classList.toggle('on-dark', overlap);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toggle.addEventListener('click', () => nav.classList.toggle('is-open'));
links.forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

/* ---------- Custom cursor ---------- */
const cursor = document.querySelector('.cursor');
if (matchMedia('(hover: hover)').matches) {
  let tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  const loop = () => {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.querySelectorAll('a, button, .card, .reel').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
  });
}

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .hero__title, .contact__title, .card').forEach(el => io.observe(el));

/* ---------- Photo filter ---------- */
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.classList.toggle('is-hidden', !show);
    });
  });
});

/* ---------- Lightbox for photos ---------- */
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox.querySelector('img');
const lbClose = lightbox.querySelector('.lightbox__close');
const lbPrev = lightbox.querySelector('.lightbox__prev');
const lbNext = lightbox.querySelector('.lightbox__next');
let lbIndex = 0;
let visibleImgs = [];

const openLb = (i) => {
  visibleImgs = Array.from(cards)
    .filter(c => !c.classList.contains('is-hidden'))
    .map(c => ({
      src: c.querySelector('img').src.replace(/w=\d+/, 'w=1600'),
      alt: c.querySelector('img').alt
    }));
  lbIndex = i;
  lbImg.src = visibleImgs[lbIndex].src;
  lbImg.alt = visibleImgs[lbIndex].alt;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};
const closeLb = () => {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};
const step = (dir) => {
  lbIndex = (lbIndex + dir + visibleImgs.length) % visibleImgs.length;
  lbImg.src = visibleImgs[lbIndex].src;
  lbImg.alt = visibleImgs[lbIndex].alt;
};

cards.forEach((card) => {
  card.addEventListener('click', () => {
    const list = Array.from(cards).filter(c => !c.classList.contains('is-hidden'));
    const idx = list.indexOf(card);
    if (idx >= 0) openLb(idx);
  });
});
lbClose.addEventListener('click', closeLb);
lbPrev.addEventListener('click', () => step(-1));
lbNext.addEventListener('click', () => step(1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
