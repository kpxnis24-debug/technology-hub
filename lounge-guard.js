/* TECHNOLOGY HUB lounge session guard v1 */
(() => {
  'use strict';
  const AUTH = 'th_hideaway_unlocked_v6';
  const BACKUP = 'th_backup_lounge_unlocked_v1';
  const AWAY = 'th_lounge_away_v6_1';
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
  if (!hasAuth() && !hasBackup()) { location.replace('terminal.html'); return; }
  // Backup-code access is an alternate entry method, not a timer bypass.
  if (hasBackup() && !hasAuth()) sessionStorage.setItem(AUTH, 'yes');
  const previous = Number(sessionStorage.getItem(AWAY) || 0);
  if (previous && Date.now() - previous >= 10000) { expire(); return; }
  sessionStorage.removeItem(AWAY);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (!sessionStorage.getItem(AWAY)) sessionStorage.setItem(AWAY, String(Date.now()));
    } else {
      const since = Number(sessionStorage.getItem(AWAY) || 0);
      if (since && Date.now() - since >= 10000) expire();
      else sessionStorage.removeItem(AWAY);
    }
  });
})();
