/* a palavra estica perto do mouse ou do dedo */
(() => {
  const box = document.querySelector("#palavra"); if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ls = [...box.querySelectorAll("g[data-x]")], svg = box.querySelector("svg"); let raf, alvo = null;
  const s = ls.map(() => 1), base = ls.map((_, i) => [1.12, .9, .72, .72, .9, 1.12][i]);
  const passo = () => {
    let vivo = false;
    ls.forEach((g, i) => { const q = alvo === null ? base[i] : .62 + 1.15 * Math.exp(-(((+g.dataset.x - alvo) / 190) ** 2)); s[i] += (q - s[i]) * .16; if (Math.abs(q - s[i]) > .002) vivo = true; g.setAttribute("transform", `translate(0 ${470 - 470 * s[i]}) scale(1 ${s[i]})`); });
    raf = vivo ? requestAnimationFrame(passo) : 0;
  };
  const vai = () => { if (!raf) raf = requestAnimationFrame(passo); };
  box.addEventListener("pointermove", e => { const r = svg.getBoundingClientRect(); alvo = (e.clientX - r.left) / r.width * 1240; vai(); });
  box.addEventListener("pointerleave", () => { alvo = null; vai(); }); box.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") { alvo = null; vai(); } });
  vai();
})();
/* clique na cor copia o HEX */
document.querySelectorAll(".swatch-cor").forEach(b => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.dataset.hex); b.dataset.copied = ""; setTimeout(() => delete b.dataset.copied, 1400); } catch {} }));
