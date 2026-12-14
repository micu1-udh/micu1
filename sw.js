/* Service worker ของหน้าเปิดระบบ MICU 1
 * มีไว้ให้ Chrome (Android) ติดตั้งเป็นแอปได้ · ไม่เก็บข้อมูลใดๆ ไว้ในเครื่อง (ส่งต่อทุกคำขอไปที่เครือข่ายตามปกติ) */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
