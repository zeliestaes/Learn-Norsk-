import { Boat } from './boat.js';
Boat(document.getElementById('app'));
if ('serviceWorker' in navigator) {
  let reloading = false;
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || reloading) return; reloading = true; location.reload(); });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
