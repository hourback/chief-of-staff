// Copyright (c) 2026-2027 Ali J. Nabavi. All rights reserved. See LICENSE.
// Cache-first service worker: the app shell is cached on install so it opens with no network.
// Bump CACHE whenever a cached file changes, or installed phones keep the old version.
const CACHE = "cos-v45";
const SHELL = ["./", "./index.html", "./behaviors.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
// cache: "reload" skips the browser's HTTP cache. Without it, an update could store the OLD index.html
// (GitHub Pages lets browsers reuse files for 10 minutes) and then serve it forever, cache-first.
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && (e.request.url.startsWith(self.location.origin) || /fonts\.(googleapis|gstatic)\.com/.test(e.request.url))) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match("./index.html"))));
});
