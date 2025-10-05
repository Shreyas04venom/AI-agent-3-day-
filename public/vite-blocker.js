// This script blocks requests to Vite client resources
(function() {
  // Override fetch to block Vite client requests
  const originalFetch = window.fetch;
  window.fetch = function(input, init) {
    if (typeof input === 'string' && input.includes('/@vite/client')) {
      console.log('Blocked request to Vite client:', input);
      return Promise.resolve(new Response('', { status: 200 }));
    }
    return originalFetch.apply(this, arguments);
  };

  // Override XMLHttpRequest to block Vite client requests
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...args) {
    if (typeof url === 'string' && url.includes('/@vite/client')) {
      console.log('Blocked XHR request to Vite client:', url);
      this.abort();
      return;
    }
    return originalOpen.apply(this, [method, url, ...args]);
  };

  console.log('Vite client blocker initialized');
})();