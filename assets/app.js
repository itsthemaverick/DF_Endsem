/* SPPU Digital Finance Study Hub - Mobile-First Interactivity (v2) */
(function () {
  // Theme Toggle + Mobile Browser Theme-Color Sync
  const root = document.documentElement;
  const metaTheme = document.getElementById('metaThemeColor');
  const savedTheme = localStorage.getItem('df_theme') || 'light';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('df_theme', theme);
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b1120' : '#f6f8fc');
    }
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  }
  applyTheme(savedTheme);

  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // Generic Tab Switcher + Auto-Center Active Tab on Mobile
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        const activePanel = group.querySelector(`[data-panel="${target}"]`);
        if (activePanel) activePanel.classList.add('active');
      });
    });
  });

  // Hide swipe hint once user scrolls a wide diagram
  document.querySelectorAll('.diagram-box').forEach(box => {
    const hint = box.querySelector('.swipe-hint');
    if (!hint) return;
    box.addEventListener('scroll', () => {
      if (box.scrollLeft > 24) {
        hint.style.opacity = '0.35';
      }
    }, { passive: true });
  });
})();
