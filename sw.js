var CACHE = 'ifada-v17';
var FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(FICHIERS.map(function(f){ return c.add(f).catch(function(){}); }));   /* un fichier manquant n'empêche plus l'installation */
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(ks){
      return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

/* Réseau d'abord (revalidation forcée), cache en secours hors ligne.
   Jamais d'interception : autres sites (Google, OneSignal…) ni dossier push/onesignal/ (worker OneSignal). */
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== self.location.origin) return;
  if(url.pathname.indexOf('/push/onesignal/') > -1) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(function(r){
      if(r && r.ok){ var copie = r.clone(); caches.open(CACHE).then(function(c){ c.put(req, copie); }).catch(function(){}); }
      return r;
    }).catch(function(){
      return caches.match(req).then(function(m){ return m || caches.match('./'); });
    })
  );
});
