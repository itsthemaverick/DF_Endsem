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

  // Study Progress Checklist (Index Page)
  const checks = document.querySelectorAll('.study-check');
  if (checks.length) {
    const saved = JSON.parse(localStorage.getItem('df_progress') || '{}');
    function updateBar() {
      const total = checks.length;
      let done = 0;
      checks.forEach(cb => {
        if (cb.checked) done++;
        cb.closest('.check-item').classList.toggle('done', cb.checked);
      });
      const pct = Math.round((done / total) * 100);
      const bar = document.getElementById('progressFill');
      const lbl = document.getElementById('progressLabel');
      if (bar) bar.style.width = pct + '%';
      if (lbl) lbl.textContent = `${done}/${total} Ready (${pct}%)`;
    }
    checks.forEach(cb => {
      cb.checked = !!saved[cb.dataset.id];
      cb.addEventListener('change', () => {
        saved[cb.dataset.id] = cb.checked;
        localStorage.setItem('df_progress', JSON.stringify(saved));
        updateBar();
      });
    });
    updateBar();
  }

  // Interactive Quiz Engine (PYQ Page)
  const quizCards = document.querySelectorAll('.quiz-card');
  if (quizCards.length) {
    let score = 0;
    let answered = 0;
    const scoreEl = document.getElementById('quizScore');
    quizCards.forEach(card => {
      const correctIdx = card.dataset.answer;
      const explain = card.dataset.explain;
      const opts = card.querySelectorAll('.quiz-opt');
      const fb = card.querySelector('.quiz-feedback');
      opts.forEach(opt => {
        opt.addEventListener('click', () => {
          if (card.dataset.locked === '1') return;
          card.dataset.locked = '1';
          answered++;
          const chosen = opt.dataset.opt;
          if (chosen === correctIdx) {
            opt.classList.add('correct');
            score++;
            fb.style.color = 'var(--emerald)';
            fb.textContent = '✓ Correct! ' + explain;
          } else {
            opt.classList.add('wrong');
            card.querySelector(`[data-opt="${correctIdx}"]`).classList.add('correct');
            fb.style.color = 'var(--rose)';
            fb.textContent = '✗ Not quite. ' + explain;
          }
          fb.style.display = 'block';
          if (scoreEl) scoreEl.textContent = `Score: ${score}/${answered} (${quizCards.length})`;
        });
      });
    });
  }

  // Interactive Blockchain Tamper Simulator (Unit 3)
  const bcData2 = document.getElementById('bcData2');
  if (bcData2) {
    function miniHash(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return ('0000' + (h >>> 0).toString(16)).slice(-8).toUpperCase();
    }
    const origB2 = 'A -> B : ₹5,000';
    function renderChain() {
      const d1 = 'Genesis Block (₹0)';
      const h1 = '00A4' + miniHash(d1);
      const d2 = bcData2.value;
      const h2 = (d2 === origB2 ? '00B9' : 'FF9E') + miniHash(h1 + d2);
      const d3 = 'B -> C : ₹2,500';
      const expectedPrev3 = '00B9' + miniHash(h1 + origB2);
      const tampered = d2 !== origB2;

      document.getElementById('b1Hash').textContent = h1;
      document.getElementById('b2Prev').textContent = h1;
      document.getElementById('b2Hash').textContent = h2;
      document.getElementById('b3Prev').textContent = expectedPrev3;
      document.getElementById('b3Hash').textContent = '00C7' + miniHash(expectedPrev3 + d3);

      document.getElementById('block2Card').classList.toggle('invalid', tampered);
      document.getElementById('block3Card').classList.toggle('invalid', tampered);
      const status = document.getElementById('chainStatus');
      if (tampered) {
        status.textContent = '⚠️ CHAIN BROKEN! Block #2 hash changed, so Block #3 Prev-Hash no longer matches.';
        status.style.color = 'var(--rose)';
      } else {
        status.textContent = '✅ CHAIN VALID! Every block links to the previous hash.';
        status.style.color = 'var(--emerald)';
      }
    }
    bcData2.addEventListener('input', renderChain);
    const resetBtn = document.getElementById('resetChainBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        bcData2.value = origB2;
        renderChain();
      });
    }
    renderChain();
  }
})();
