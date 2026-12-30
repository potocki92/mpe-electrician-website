self.addEventListener("push", event => {
  const data = event.data?.json() || {};
  const reminder = data.kind === "reminder";
  event.waitUntil(self.registration.showNotification(reminder ? "MPE • Przypomnienie" : "MPE • Nowe zgłoszenie", {
    body: reminder ? "Masz zaplanowane zadanie. Otwórz szczegóły w panelu." : "Otwórz panel, aby zobaczyć zgłoszenie.",
    icon: "/mpe-icon/192", tag: data.id, data: {lead:data.lead, id:data.id}
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const {lead,id} = event.notification.data || {};
  const params = new URLSearchParams({lead,alert:id});
  event.waitUntil(self.clients.openWindow("/admin?"+params));
});
