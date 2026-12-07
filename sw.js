self.addEventListener('install', e => {
  self.skipWaiting();
});
self.addEventListener('fetch', e => {
  // Keep it simple - just let the phone load normally
});