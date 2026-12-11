// Service worker Aplikasi A: menyimpan cangkang aplikasi agar bisa diinstal dan terbuka cepat.
// Data terbaru selalu diambil dari Google Sheets; salinan data terakhir disimpan index.html di localStorage (bukan di sini).
// Versi 5.5: status rebagging kedatangan (Ready / Pending). Versi 5.4: peringatan data ganda & Qtt bukan kelipatan 25. Versi 5.3: aplikasi lebih cepat dibuka (data dimuat bersamaan + data terakhir disimpan di perangkat). Versi 5.2: akses perangkat (nama unik, master, izin edit, histori akses). Versi 5.1: reset kedatangan bahan baku. Versi 5: menu cetak rekap bulanan & tahunan (PDF) dan reset data tahunan. Ganti angka versi setiap kali tampilan diperbarui.
const C = 'app-a-v5-5', ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './logo-urp-putih.png', './logo-urp.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
});
