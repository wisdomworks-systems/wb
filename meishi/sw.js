const NA = 'wbm-359e5ed920', SAKI = ["./","app.8432618ceb.css","app.b44db892cb.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","manifest.webmanifest","supabase.59d39487c3.js"];
self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(NA);
    await Promise.all(SAKI.map(async (u) => {
      const r = await fetch(new Request(u, { cache: 'reload' }));
      if (!r.ok) throw new Error(u + ' ' + r.status);
      if (u === './') { const t = await r.clone().text(); for (const f of SAKI) if (/^(app|supabase)\./.test(f) && !t.includes('"' + f + '"')) throw new Error('画面の元が、まだ前の版です'); }
      await c.put(u, r);
    }));
  })());
});
self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('wbm-') && k !== NA) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', (ev) => { if (ev.data === 'ima') self.skipWaiting(); });
self.addEventListener('fetch', (ev) => {
  const q = ev.request, u = new URL(q.url), koko = new URL('./', self.location.href);
  if (q.method !== 'GET' || u.origin !== koko.origin || !u.pathname.startsWith(koko.pathname)) return;
  if (u.pathname.endsWith('/version.json')) return;
  ev.respondWith((async () => {
    const c = await caches.open(NA), aru = q.mode === 'navigate' ? await c.match('./') : await c.match(q, { ignoreSearch: true });
    return aru || fetch(q);
  })());
});
