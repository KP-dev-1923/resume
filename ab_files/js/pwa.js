if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // updateViaCache: 'none' makes the browser always revalidate sw.js instead of using its HTTP cache
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(function(registration) {
      // Registration was successful
      console.log('ServiceWorker registration successful with scope: ', registration.scope);
      registration.update();
    }, function(err) {
      // registration failed :(
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}
