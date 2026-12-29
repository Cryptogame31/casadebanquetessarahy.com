(function () {
  if (window.__sarahyOaiqTrackingBound) return;
  window.__sarahyOaiqTrackingBound = true;

  window.trackSarahyAppointment = function () {
    if (typeof window.oaiq === "function") {
      window.oaiq("measure", "appointment_scheduled", { type: "customer_action" });
    }
  };

  window.trackSarahyWhatsApp = function () {
    if (typeof window.oaiq === "function") {
      window.oaiq("measure", "custom", { type: "custom" }, { custom_event_name: "ingresoporwasap" });
    }
  };

  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      var link = target && target.closest ? target.closest("a[href]") : null;
      if (!link) return;

      var href = (link.getAttribute("href") || "").toLowerCase();
      if (href.indexOf("wa.me/") !== -1 || href.indexOf("api.whatsapp.com/") !== -1) {
        window.trackSarahyWhatsApp();
      }
    },
    true
  );
})();
