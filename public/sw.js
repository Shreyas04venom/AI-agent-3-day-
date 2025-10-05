// Service worker to block Vite client requests
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  // Block Vite client requests
  if (url.pathname.includes('/@vite/client')) {
    event.respondWith(new Response('', { status: 200 }));
    return;
  }
  
  // Let other requests pass through
  event.respondWith(fetch(event.request));
});