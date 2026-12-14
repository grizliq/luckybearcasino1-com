document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-ref]");
  if (!link || typeof window.ym !== "function") return;

  const block = link.closest("header, section, footer, main");
  const placement = link.dataset.offerPlacement || block?.id ||
    block?.classList[0] || block?.tagName.toLowerCase() || "page";
  const path = location.pathname;
  window.ym(114782100, "reachGoal", "partner_click", { placement, path });
  window.ym(114782100, "params", { partner_click: { [path]: placement } });
});
