// Service worker острова (NOTIFICATIONS-SPEC §8): лише push і натискання; запитів застосунку не перехоплює.
// Payload — фіксований текст без вмісту (N-1): { title, body, tag }.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('push', event => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch { data = {}; }
    event.waitUntil(self.registration.showNotification(data.title || 'Islands', { body: data.body || '', tag: data.tag, data: { url: '/island/new' } }));
});

// Відкрита вкладка острова лише отримує фокус і перечитує дані (§6.1): навігація скинула б чернетку допису.
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil((async () => {
        const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        const open = windows.find(w => new URL(w.url).pathname.startsWith('/island'));
        if (open) { open.postMessage({ type: 'island:refresh' }); return open.focus(); }
        return self.clients.openWindow(event.notification.data?.url || '/island/new');
    })());
});
