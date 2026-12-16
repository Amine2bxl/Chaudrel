// Enregistre le service worker pour transformer le site en PWA installable.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('SW registration failed:', err);
    });
  });
}

// D-054 (demande client) : rendu d'application, pas de zoom au pincement.
// Safari iOS ignore `user-scalable=no` ; ses gestes propriétaires se bloquent
// ici, le double appui et le pincement ailleurs par `touch-action` (index.css).
if (typeof document !== 'undefined') {
  const stop = (e) => e.preventDefault();
  document.addEventListener('gesturestart', stop, { passive: false });
  document.addEventListener('gesturechange', stop, { passive: false });
}
