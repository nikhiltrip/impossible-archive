(() => {
  "use strict";

  // Keep local previews and Vercel preview deployments out of production data.
  if (location.hostname !== "nikhiltrip.vercel.app") return;

  window.va = window.va || function (...args) {
    (window.vaq = window.vaq || []).push(args);
  };

  // Avoid sending query parameters or hash navigation in page/event URLs.
  window.va("beforeSend", (event) => {
    const url = new URL(event.url);
    url.search = "";
    url.hash = "";
    return { ...event, url: url.href };
  });

  // Delegation also covers the contact link rendered after initial page load.
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin ||
        url.pathname !== "/Nikhil-Tripathi-Resume.pdf") return;

    // Custom events require Vercel Pro/Enterprise; no identity is attached.
    window.va("event", {
      name: "resume_click",
      data: { placement: link.closest("header") ? "header" : "contact" },
    });
  });

  const script = document.createElement("script");
  script.src = "/_vercel/insights/script.js";
  script.async = true;
  document.head.appendChild(script);
})();
