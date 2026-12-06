// The skip link, the header's Bigger text and Hide this page buttons, and Start over on the cover.
import { $ } from "/app/shared/lib/dom.js";
import { t } from "/app/shared/lib/page-text.js";

export function renderSize() {
  const big = document.documentElement.classList.contains("big");
  $("sizeIcon").textContent = big ? "A−" : "A+";
  $("sizeLabel").textContent = big ? t("size_down") : t("size_up");
}

export function initPageControls(clearAll) {
  // The skip link only moves focus. Followed as a link it would set the address to #main, which the router reads as Home.
  document.querySelector("a.skip").addEventListener("click", (e) => { e.preventDefault(); $("main").focus(); });
  $("hide").addEventListener("click", () => { clearAll(); $("cover").hidden = false; $("startOver").focus(); });
  $("startOver").addEventListener("click", () => { $("cover").hidden = true; location.hash = "#home"; });
  $("size").addEventListener("click", () => {
    document.documentElement.classList.toggle("big", !document.documentElement.classList.contains("big"));
    renderSize();
  });
}
