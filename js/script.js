(() => {
  const btn = document.getElementById('theme-toggle');
  const hint = document.getElementById('hint');
  const KEY = 'day-night-toggle';

  function apply(night) {
    btn.setAttribute('aria-checked', String(night));
    btn.setAttribute('aria-label', night ? 'Switch to day mode' : 'Switch to night mode');
    document.body.classList.toggle('night', night);
    hint.textContent = night ? 'Night mode' : 'Day mode';
    try { localStorage.setItem(KEY, night ? 'night' : 'day'); } catch (e) {}
  }

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  const prefersDark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  apply(saved ? saved === 'night' : prefersDark);

  btn.addEventListener('click', () => apply(btn.getAttribute('aria-checked') !== 'true'));
})();
