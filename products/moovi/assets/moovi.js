(() => {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, h = document.querySelector(".hero");
  if (!calmo && matchMedia("(hover: hover)").matches) h.addEventListener("pointermove", e => { h.style.setProperty("--mx", (e.clientX / innerWidth * 2 - 1).toFixed(3)); h.style.setProperty("--my", (e.clientY / innerHeight * 2 - 1).toFixed(3)); });
  /* rastro: um par de passos a cada pedaço de caminho */
  const t = document.querySelector(".trilha"), cor = ["simbolo", "simbolo-claro"]; let ux = -999, uy = 0, n = 0, bx = 0;
  const pisa = (x, y) => { const i = document.createElement("i"); i.innerHTML = `<img src="logo/moovi-${cor[n++ % 2]}.svg" alt="">`; i.style.left = x + "px"; i.style.top = y + "px"; t.append(i); setTimeout(() => i.remove(), 2000); };
  t.addEventListener("pointermove", e => { const r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (Math.hypot(x - ux, y - uy) < 105) return; ux = x; uy = y; pisa(x, y); });
  document.querySelector("#passos").addEventListener("click", () => { const r = t.getBoundingClientRect(); for (let k = 0; k < 9; k++) setTimeout(() => pisa(r.width * (.06 + k * .11), r.height * (.78 - k * .05 + (k % 2) * .06)), k * 130); });
  /* copiar cor */
  document.querySelectorAll(".tintas button").forEach(b => b.addEventListener("click", async () => { const s = b.querySelector("span"), v = b.dataset.hex; try { await navigator.clipboard.writeText(v); s.textContent = "Copiado"; } catch { s.textContent = v; } setTimeout(() => s.textContent = v, 1400); }));
})();
