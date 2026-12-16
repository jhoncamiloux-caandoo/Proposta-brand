/* stickers que se arrastam com o mouse ou o dedo */
document.querySelectorAll(".drag").forEach(el => {
  let x = 0, y = 0, sx, sy;
  el.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && el.closest(".mural")) return; // no celular o mural rola normalmente
    e.preventDefault(); el.setPointerCapture(e.pointerId); sx = e.clientX - x; sy = e.clientY - y; el.classList.add("is-held");
  });
  el.addEventListener("pointermove", e => {
    if (!el.classList.contains("is-held")) return;
    x = e.clientX - sx; y = e.clientY - sy; el.style.setProperty("--dx", x + "px"); el.style.setProperty("--dy", y + "px");
  });
  ["pointerup", "pointercancel"].forEach(t => el.addEventListener(t, () => el.classList.remove("is-held")));
});
/* clique na faixa de cor copia o HEX */
document.querySelectorAll(".band[data-hex]").forEach(b => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.dataset.hex); b.dataset.copied = ""; setTimeout(() => delete b.dataset.copied, 1400); } catch {} }));
