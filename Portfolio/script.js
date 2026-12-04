const hero = document.querySelector('.hero');
const layers = document.querySelectorAll('[data-depth]');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

// Mouse position (-0.5 to 0.5) and a smoothed copy of it
let targetX = 0, targetY = 0, x = 0, y = 0;
let running = false;

function render() {
  x += (targetX - x) * 0.08;
  y += (targetY - y) * 0.08;
  const scroll = Math.min(window.scrollY / hero.offsetHeight, 1);

  layers.forEach(layer => {
    const depth = Number(layer.dataset.depth);
    layer.style.setProperty('--x', `${-x * depth}px`);
    // Far layers lag behind on scroll, which adds depth
    layer.style.setProperty('--y', `${-y * depth * 0.5 + scroll * (30 - depth) * 3}px`);
  });

  running = Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001;
  if (running) requestAnimationFrame(render);
}

function update() {
  if (calm.matches || running) return;
  running = true;
  requestAnimationFrame(render);
}

hero.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  targetX = e.clientX / window.innerWidth - 0.5;
  targetY = e.clientY / hero.offsetHeight - 0.5;
  update();
});
hero.addEventListener('pointerleave', () => { targetX = targetY = 0; update(); });
window.addEventListener('scroll', update, { passive: true });

// Mobile menu
const button = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}
button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
