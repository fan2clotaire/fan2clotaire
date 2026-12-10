/* Fan2Clotaire v3.1 : les themes personnalises sont desactives.
   Tous les visiteurs utilisent maintenant site-core.css. */
(function () {
  const fixed = {
    "--theme-background": "#111827",
    "--theme-accent": "#6366f1",
    "--theme-secondary": "#8b5cf6",
    "--theme-card": "rgba(255,255,255,.07)",
    "--theme-border": "rgba(255,255,255,.12)",
    "--theme-button": "#6366f1",
    "--theme-text": "#ffffff",
    "--theme-text-secondary": "#a1a1aa",
    "--theme-metallic": "none"
  };
  Object.entries(fixed).forEach(([key, value]) => document.documentElement.style.setProperty(key, value));
})();
