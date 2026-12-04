/* TECHNOLOGY HUB lounge session guard v2 */
(() => {
  'use strict';
  const AUTH = 'th_hideaway_unlocked_v6';
  const BACKUP = 'th_backup_lounge_unlocked_v1';
  const AWAY = 'th_lounge_away_v6_1';
  const LIMIT = 10000;
  const TERMINAL = 'terminal.html?expired=1';
  const hasBackup = () => localStorage.getItem(BACKUP) === 'yes';
  const hasAuth = () => sessionStorage.getItem(AUTH) === 'yes';
  const expire = () => {
    sessionStorage.removeItem(AUTH);
    localStorage.removeItem(BACKUP);
    sessionStorage.removeItem(AWAY);
    sessionStorage.removeItem('th_hunt_v6_1');
    location.replace(TERMINAL);
  };
  const checkAway = () => {
    const since = Number(sessionStorage.getItem(AWAY) || 0);
    if (since && Date.now() - since >= LIMIT) { expire(); return true; }
    if (since) sessionStorage.removeItem(AWAY);
    return false;
  };
  if (!hasAuth() && !hasBackup()) { location.replace('terminal.html'); return; }
  // Both normal and backup access are subject to the same away-time limit.
  if (hasBackup() && !hasAuth()) sessionStorage.setItem(AUTH, 'yes');
  if (checkAway()) return;
  let hiddenTimer = null;
  const markHidden = () => {
    if (!sessionStorage.getItem(AWAY)) sessionStorage.setItem(AWAY, String(Date.now()));
    if (hiddenTimer) clearTimeout(hiddenTimer);
    hiddenTimer = setTimeout(() => {
      if (document.visibilityState === 'hidden') checkAway();
    }, LIMIT + 50);
  };
  const markVisible = () => {
    if (hiddenTimer) { clearTimeout(hiddenTimer); hiddenTimer = null; }
    checkAway();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') markHidden();
    else markVisible();
  });
  window.addEventListener('pagehide', markHidden);
  window.addEventListener('pageshow', markVisible);
  window.addEventListener('focus', markVisible);
  window.addEventListener('blur', () => {
    // Blur is a secondary signal; visibilitychange remains the primary tab signal.
    if (document.visibilityState === 'hidden') markHidden();
  });
})();
