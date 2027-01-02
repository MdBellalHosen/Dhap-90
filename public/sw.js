/* Shows the reminders of Dhap 90. It keeps nothing and changes no page. */

self.addEventListener("push", (event) => {
  let message = {};
  try {
    message = event.data ? event.data.json() : {};
  } catch {
    // A message that cannot be read still has to show something.
  }
  event.waitUntil(
    self.registration.showNotification(message.title || "Dhap 90", {
      body: message.body || "",
      icon: "/icons/icon-192.png",
      badge: "/icons/badge-96.png",
      tag: message.tag || "dhap-90",
      data: { url: message.url || "/" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data.url, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then(async (open) => {
      // A test may be running in an open window, so that one is left alone unless it is on the same page.
      const same = open.find((client) => client.url === url);
      return same ? same.focus() : self.clients.openWindow(url);
    }),
  );
});

/* The browser has changed the address it takes messages at. */
self.addEventListener("pushsubscriptionchange", (event) => {
  const old = event.oldSubscription;
  event.waitUntil(
    (async () => {
      const options = old && old.options;
      const fresh = event.newSubscription || (options && (await self.registration.pushManager.subscribe(options)));
      if (!fresh) return;
      await fetch("/api/reminders/device", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...fresh.toJSON(), old: old ? old.endpoint : undefined }),
      });
    })(),
  );
});
