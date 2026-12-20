// Shrani aplikacijo v telefon, da deluje tudi brez signala.
const RAZLICICA='dodatna-dela-v11';
const DATOTEKE=['./','index.html','jspdf.umd.min.js','pisave.js','manifest.webmanifest','ikona-192.png','ikona-512.png','ikona-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(RAZLICICA).then(c=>c.addAll(DATOTEKE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==RAZLICICA).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(RAZLICICA).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
