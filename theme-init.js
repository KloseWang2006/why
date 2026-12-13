// Apply the saved theme before painting the page to avoid a light/dark flash.
(() => {
  let theme = 'dark';
  try {
    const saved = localStorage.getItem('why-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {}
  document.documentElement.dataset.theme = theme;
})();
