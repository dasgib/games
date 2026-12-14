/* Bildschirm wach halten, solange ein Spiel offen ist (Screen Wake Lock API).
   Wird beim ersten Tippen angefordert und nach dem Zurückkehren in die App erneut. */
(() => {
  let lock = null;
  async function request() {
    if (lock || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    try {
      lock = await navigator.wakeLock.request('screen');
      lock.addEventListener('release', () => { lock = null; });
    } catch (e) { /* nicht erlaubt oder nicht unterstützt: dann eben nicht */ }
  }
  for (const ev of ['pointerdown', 'touchend', 'click']) document.addEventListener(ev, request, { passive: true });
  document.addEventListener('visibilitychange', request);
})();
