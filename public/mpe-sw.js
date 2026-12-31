self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

async function badge(count) {
  if (!Number.isSafeInteger(count) || count < 0 || !self.navigator?.setAppBadge) return;
  if (count === 0) await self.navigator.clearAppBadge();
  else await self.navigator.setAppBadge(count);
}

self.addEventListener("push", event => {
  const data = event.data?.json() || {};
  const reminder = data.kind === "reminder";
  const test = data.kind === "test";
  const payment = data.kind === "payment";
  const title = payment ? "MPE • Termin płatności minął" : test ? "MPE • Test powiadomień" : reminder ? "MPE • Przypomnienie" : "MPE • Nowe zgłoszenie";
  const body = payment ? "Sprawdź rozliczenie w panelu." : test ? "Powiadomienia na tym urządzeniu działają."
    : reminder ? "Masz zaplanowane zadanie. Otwórz szczegóły w panelu." : "Otwórz panel, aby zobaczyć zgłoszenie.";
  event.waitUntil(Promise.all([
    self.registration.showNotification(title, {
      body, icon: "/mpe-icon/192", tag: data.id, data: {payment,lead:data.lead, id:data.id}
    }),
    badge(data.unread).catch(()=>{})
  ]));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const {payment,lead,id} = event.notification.data || {};
  const params = new URLSearchParams({lead,alert:id});
  event.waitUntil(self.clients.openWindow(payment ? "/admin/finanse?alert="+encodeURIComponent(id) : lead ? "/admin?"+params : "/admin"));
});
