(() => {
  const number = "5583921605656";

  // Mensuração de conversões no Google Analytics 4.
  const track = (eventName, params = {}) => {
    if (typeof window.gtag === "function") window.gtag("event", eventName, params);
  };

  document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
    link.addEventListener("click", () => {
      track("whatsapp_click", {
        link_url: link.href,
        link_text: (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 100)
      });
    });
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
      toggle.textContent = "☰";
    }));
  }

  const form = document.getElementById("diagnostic-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const type = document.getElementById("business-type").value;
    const goal = document.getElementById("business-goal").value;
    const city = document.getElementById("business-city").value.trim();
    if (!type || !goal) { form.reportValidity(); return; }
    track("generate_lead", {
      lead_source: "diagnostic_form",
      business_type: type,
      business_goal: goal
    });
    track("whatsapp_click", {
      link_url: "https://wa.me/" + number,
      link_text: "Diagnóstico inicial"
    });
    const message = [
      "Olá! Quero solicitar meu diagnóstico gratuito com a Performance Ads Digital.",
      "",
      `Tipo de negócio: ${type}.`,
      `Meu principal objetivo: ${goal}.`,
      city ? `Cidade/Estado: ${city}.` : "",
      "",
      "Podemos conversar sobre os próximos passos?"
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
})();
