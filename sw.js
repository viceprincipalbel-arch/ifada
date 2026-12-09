var CACHE = 'ifada-v13';
var FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FICHIERS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(ks){
      return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

/* Réseau d'abord, en demandant TOUJOURS une revalidation au serveur (cache: 'no-cache') :
   sans cela, GitHub Pages renvoie l'ancienne page pendant ~10 minutes après une mise à jour.
   Le cache de l'application ne sert que de secours quand il n'y a pas de réseau.
   Les appels vers Google (liste des élèves, impression) ne sont jamais mis en cache. */
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(function(r){
      var copie = r.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copie); });
      return r;
    }).catch(function(){
      return caches.match(req).then(function(m){ return m || caches.match('./'); });
    })
  );
});
