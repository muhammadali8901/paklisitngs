// Service worker placeholder
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

// Fetch handler: network pass-through, no caching. A fetch handler is
// required for the app to be installable as a PWA.
self.addEventListener('fetch', () => {
  // Intentionally empty — requests fall through to the network.
})
