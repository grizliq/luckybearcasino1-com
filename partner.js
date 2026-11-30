/* Перед запуском замените на отдельную реферальную ссылку нового сайта. */
const partnerUrl = "https://fastgame777.xyz/9M8hLa";
for (const link of document.querySelectorAll("[data-ref]")) {
  link.href = partnerUrl;
  link.addEventListener("click", () => {
    if (typeof window.ym === "function") window.ym(114782100, "reachGoal", "partner_click");
  });
}
