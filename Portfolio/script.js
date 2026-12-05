document.documentElement.classList.add('js');

const hero = document.querySelector('.hero');
const layers = document.querySelectorAll('[data-depth]');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

// Depth effect: nearer layers (bigger data-depth) move more
let mouseX = 0, mouseY = 0, queued = false;

function draw() {
  queued = false;
  const scroll = Math.min(window.scrollY / hero.offsetHeight, 1);
  layers.forEach((layer) => {
    const depth = Number(layer.dataset.depth);
    const x = calm.matches ? 0 : -mouseX * depth;
    // On scroll the title sinks behind the cut-out
    const sink = layer.classList.contains('title') ? scroll * 140 : 0;
    const y = calm.matches ? 0 : -mouseY * depth * 0.5 + sink;
    layer.style.setProperty('--x', `${x}px`);
    layer.style.setProperty('--y', `${y}px`);
  });
}

function update() {
  if (!queued) { queued = true; requestAnimationFrame(draw); }
}

hero.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  mouseX = e.clientX / window.innerWidth - 0.5;
  mouseY = e.clientY / hero.offsetHeight - 0.5;
  update();
});
hero.addEventListener('pointerleave', () => { mouseX = mouseY = 0; update(); });
window.addEventListener('scroll', update, { passive: true });

// Mobile menu
const button = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}
button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Hide the logo if the file isn't there
const logo = document.querySelector('.brand img');
if (logo.complete && !logo.naturalWidth) logo.remove();
else logo.addEventListener('error', () => logo.remove());

// Solid nav after scrolling, and mark the section being read
const nav = document.querySelector('.nav');
const links = [...menu.querySelectorAll('a')];
function spy() {
  nav.classList.toggle('solid', window.scrollY > 40);
  const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
  const passed = links.filter((a) => document.querySelector(a.hash).getBoundingClientRect().top <= window.innerHeight * 0.4);
  const current = atEnd ? links.at(-1) : passed.at(-1) || links[0];
  links.forEach((a) => a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll', spy, { passive: true });
spy();

// Pop-ups: project videos and achievement photos
const videoBox = document.getElementById('video');
const player = videoBox.querySelector('video');
document.querySelectorAll('[data-video]').forEach((b) => b.addEventListener('click', () => {
  document.getElementById('video-title').textContent = b.dataset.title;
  player.src = b.dataset.video;
  videoBox.showModal();
  player.play().catch(() => {}); // autoplay may be blocked; controls still work
}));
videoBox.addEventListener('close', () => { player.pause(); player.removeAttribute('src'); player.load(); });
document.querySelectorAll('[data-open]').forEach((b) =>
  b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal()));
// Clicking the dark backdrop closes the pop-up
document.querySelectorAll('dialog').forEach((d) =>
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

// Copy buttons
const EMAIL = 'Ehrnellg@gmail.com';
const toast = document.querySelector('.toast');
let toastTimer;
async function copy(text, done) {
  try { await navigator.clipboard.writeText(text); toast.textContent = done; }
  catch { toast.textContent = 'Copy failed. Select the text and copy it by hand'; }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 2500);
}
document.getElementById('copy-email').addEventListener('click', () => copy(EMAIL, 'Email copied'));

// Contact form: the browser validates, then the visitor's email app opens
const form = document.getElementById('contact-form');
const copyMessage = document.getElementById('copy-msg');
let message = '';
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const tel = data.get('tel').trim();
  message = `${data.get('msg').trim()}\n\nFrom: ${name}${tel ? `\nNumber: ${tel}` : ''}`;
  copyMessage.hidden = false;
  document.getElementById('feedback').hidden = false;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(message)}`;
});
copyMessage.addEventListener('click', () => copy(message, 'Message copied'));
