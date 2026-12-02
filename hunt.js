/* TECHNOLOGY HUB puzzle: session-only clues and randomized placements.
   This is a browser-side game effect, not real authentication. */
(() => {
  const DATA_KEY = 'th_hunt_v6';
  const AWAY_KEY = 'th_lounge_away_v6';
  const makeData = () => {
    const digits = Array.from({length: 8}, () => String(Math.floor(Math.random() * 10)));
    return { digits, placements: Array.from({length: 4}, () => [Math.random(), Math.random()]), created: Date.now() };
  };
  const read = () => {
    try { const d = JSON.parse(sessionStorage.getItem(DATA_KEY)); return d && d.digits?.length === 8 ? d : null; }
    catch { return null; }
  };
  const page = document.body.dataset.huntPage;
  if (page !== undefined) {
    let data = read();
    if (!data) { data = makeData(); sessionStorage.setItem(DATA_KEY, JSON.stringify(data)); }
    const paragraphs = [...document.querySelectorAll('main p, article p, .card p')].filter(p => !p.closest('.micro-mark'));
    if (paragraphs.length) {
      const [a, b] = data.placements[Number(page)].map(x => Math.min(paragraphs.length - 1, Math.floor(x * paragraphs.length)));
      [0, 1].forEach((n) => {
        let idx = n ? b : a;
        if (n && idx === a && paragraphs.length > 1) idx = (idx + 1) % paragraphs.length;
        const mark = document.createElement('span');
        mark.className = 'micro-mark'; mark.textContent = data.digits[Number(page) * 2 + n];
        mark.setAttribute('aria-label', '小さな記録印');
        paragraphs[idx].append(' ', mark);
      });
    }
  }

  // A 10-second absence from the lounge invalidates the entire hunt.
  if (location.pathname.endsWith('hideaway.html')) {
    const awayAt = Number(sessionStorage.getItem(AWAY_KEY) || 0);
    if (awayAt && Date.now() - awayAt >= 10000) {
      sessionStorage.removeItem(DATA_KEY);
      sessionStorage.removeItem('th_hideaway_unlocked_v6');
      sessionStorage.removeItem(AWAY_KEY);
      location.replace('terminal.html?expired=1');
      return;
    }
    sessionStorage.removeItem(AWAY_KEY);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') sessionStorage.setItem(AWAY_KEY, String(Date.now()));
      else {
        const t = Number(sessionStorage.getItem(AWAY_KEY) || 0);
        if (t && Date.now() - t >= 10000) {
          sessionStorage.removeItem(DATA_KEY); sessionStorage.removeItem('th_hideaway_unlocked_v6');
          sessionStorage.removeItem(AWAY_KEY); location.replace('terminal.html?expired=1');
        } else sessionStorage.removeItem(AWAY_KEY);
      }
    });
    let internalNavigation = false;
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (link) { try { const u = new URL(link.href, location.href); if (u.origin === location.origin) internalNavigation = true; } catch {} }
    });
    window.addEventListener('pagehide', () => { if (!internalNavigation) sessionStorage.setItem(AWAY_KEY, String(Date.now())); });
  }
})();
