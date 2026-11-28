// Scramjet service worker with Sapphire DNR blocking
importScripts("/controller/controller.sw.js");
importScripts("/sapphire.sw.js");

addEventListener("fetch", (e) => {
  // Let Sapphire handle extension resource requests first
  if (typeof $sapphireRouter !== "undefined" && $sapphireRouter.shouldRoute(e)) {
    e.respondWith($sapphireRouter.route(e));
    return;
  }
  // Then Scramjet handles proxied requests
  if ($scramjetController.shouldRoute(e)) {
    e.respondWith($scramjetController.route(e));
  }
});
