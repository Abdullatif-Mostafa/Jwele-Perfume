document.addEventListener("DOMContentLoaded", () => {
  console.log("Perfume Store ready!");
});

// Improved Hero Slider (fade)
(() => {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;
  const slides = Array.from(slider.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('#hero-dots .dot'));
  if (!slides.length || !dots.length) return;

  let current = 0;
  let timer = null;
  const delay = 4300; // slightly longer for fade

  function setActive(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('bg-opacity-60', i === index));
    dots.forEach((d, i) => d.classList.toggle('bg-opacity-40', i !== index));
    current = index;
  }

  function next() { setActive((current + 1) % slides.length); }

  function start() { stop(); timer = setInterval(next, delay); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  // dot controls
  dots.forEach(d => d.addEventListener('click', (e) => {
    const idx = Number(d.dataset.index);
    if (Number.isFinite(idx)) {
      setActive(idx);
      start();
    }
  }));

  // pause on hover/touch
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('touchstart', stop, {passive: true});
  slider.addEventListener('touchend', start, {passive: true});

  // init
  setActive(0);
  start();
})();

// Mobile menu toggle
(function() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('mobile-menu-icon');
  if (!btn || !menu || !icon) return;

  function openMenu() {
    menu.classList.remove('menu-closed');
    menu.classList.add('menu-open');
    menu.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    // swap icon to X
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times', 'icon-open');
  }

  function closeMenu() {
    menu.classList.remove('menu-open');
    menu.classList.add('menu-closed');
    menu.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    // swap icon back
    icon.classList.remove('fa-times', 'icon-open');
    icon.classList.add('fa-bars');
  }

  btn.addEventListener('click', (e) => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    if (expanded) closeMenu(); else openMenu();
  });

  // close on link click
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // close on outside click
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !btn.contains(e.target)) closeMenu();
  });

  // close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // ensure initial state
  closeMenu();
})();