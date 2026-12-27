(() => {
  const toggle = document.getElementById("motionToggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const paused = document.body.classList.toggle("paused");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "✦ गति शुरू करें" : "✦ गति रोकें";
  });

  // Respect the visitor's reduced-motion accessibility preference.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("paused");
    toggle.setAttribute("aria-pressed", "true");
    toggle.textContent = "✦ गति शुरू करें";
  }
})();
