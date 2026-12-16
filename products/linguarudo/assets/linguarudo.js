/* a língua: fatia desenhada na hora entre a boca e o dedo (mesma geometria de identity/lg.py) */
(() => {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, B = [300, 452];
  const PEP = [[.27, -.27, 36], [.46, .3, 36], [.66, -.2, 33], [.86, .12, 25]], n1 = v => v.toFixed(1);
  function desenha(g, h, x, y) {
    const L = Math.max(60, Math.hypot(x - B[0], y - B[1])), est = Math.min(1, Math.sqrt(350 / L)), w0 = 118, w1 = 46 * Math.max(.62, est), c1 = [B[0], B[1] + L * .42], c2 = [x + (B[0] - x) * .25, y - L * .3], N = 36;
    const q = t => { const u = 1 - t, p = i => u * u * u * B[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * [x, y][i], k = i => 3 * u * u * (c1[i] - B[i]) + 6 * u * t * (c2[i] - c1[i]) + 3 * t * t * ([x, y][i] - c2[i]), m = Math.hypot(k(0), k(1)) || 1; return [p(0), p(1), -k(1) / m, k(0) / m]; };
    const w = t => w0 + (w1 - w0) * (1 - (1 - t) ** (2 - est)), e = [], d = [];
    for (let i = 0; i <= N; i++) { const t = i / N, [a, b, nx, ny] = q(t); e.push(n1(a + nx * w(t)) + " " + n1(b + ny * w(t))); d.unshift(n1(a - nx * w(t)) + " " + n1(b - ny * w(t))); }
    const r = n1(w1), p = `M${e.join("L")}A${r} ${r} 0 0 0 ${d[0]}L${d.join("L")}Z`; let s = `<path d="${p}" fill="var(--massa)" stroke="var(--molho)" stroke-width="12" stroke-linejoin="round"/>`;
    s += `<path d="M${[.14, .22, .3, .38, .46].map(t => q(t).slice(0, 2).map(n1).join(" ")).join("L")}" fill="none" stroke="var(--molho)" stroke-width="7" stroke-linecap="round"/>`;
    for (const [t, z, r0] of PEP) { const [a, b, nx, ny] = q(t), R = r0 * Math.max(.7, est), cx = a + nx * z * 1.7 * w(t), cy = b + ny * z * 1.7 * w(t); s += `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(R)}" fill="var(--molho)"/>` + [[-.35, -.3], [.3, -.05], [-.1, .4]].map(([u, v]) => `<circle cx="${n1(cx + u * R)}" cy="${n1(cy + v * R)}" r="${n1(R * .13)}" fill="var(--massa)"/>`).join(""); }
    g.innerHTML = s; if (h) h.setAttribute("d", p);
  }
  function mola(svg, fim) {
    const g = svg.querySelector("[data-lingua]"), h = svg.querySelector("[data-halo]"); let x = fim[0], y = fim[1], vx = 0, vy = 0, raf = 0; const alvo = [...fim];
    const passo = () => { vx = (vx + (alvo[0] - x) * .14) * .78; vy = (vy + (alvo[1] - y) * .14) * .78; x += vx; y += vy; desenha(g, h, x, y); raf = Math.abs(vx) + Math.abs(vy) + Math.abs(alvo[0] - x) + Math.abs(alvo[1] - y) > .6 ? requestAnimationFrame(passo) : 0; if (!raf) { x = alvo[0]; y = alvo[1]; vx = vy = 0; desenha(g, h, x, y); } };
    const o = { vai(a, b) { alvo[0] = a; alvo[1] = b; if (calmo) { x = a; y = b; desenha(g, h, x, y); } else if (!raf) raf = requestAnimationFrame(passo); }, poe(a, b) { x = a; y = b; vx = vy = 0; desenha(g, h, x, y); } };
    desenha(g, h, x, y); return o;
  }
  const boca = document.querySelector("#boca");
  if (boca) {
    const svg = boca.querySelector("svg"), fala = document.querySelector("#fofoca"), casa = [300, 800], m = mola(svg, casa); let i = 0, longe = false;
    const F = ["A borda é a melhor parte.", "Fria, de manhã, é melhor ainda.", "Eu comi o pedaço do meio.", "A azeitona tem ciúme da calabresa.", "Metade a metade é briga adiada.", "Ninguém come só uma fatia.", "O último pedaço já tem dono."];
    const conta = () => { i = (i + 1) % F.length; fala.textContent = F[i]; };
    const pt = e => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal, k = v.width / r.width; return [Math.max(-60, Math.min(660, (e.clientX - r.left) * k + v.x)), Math.max(560, Math.min(1180, (e.clientY - r.top) * k + v.y))]; };
    boca.addEventListener("pointerdown", e => { boca.setPointerCapture(e.pointerId); boca.classList.add("is-held"); longe = false; m.vai(...pt(e)); });
    boca.addEventListener("pointermove", e => { if (!boca.classList.contains("is-held")) return; const p = pt(e); if (Math.hypot(p[0] - casa[0], p[1] - casa[1]) > 90) longe = true; m.vai(...p); });
    ["pointerup", "pointercancel"].forEach(t => boca.addEventListener(t, () => { if (!boca.classList.contains("is-held")) return; boca.classList.remove("is-held"); m.vai(...casa); if (longe) conta(); }));
    document.querySelector("#conta").addEventListener("click", () => { conta(); m.vai(380, 1060); setTimeout(() => m.vai(...casa), calmo ? 0 : 260); });
  }
  const st = document.querySelector("#stage");
  if (st) { const m = mola(st.querySelector("svg"), [300, 800]); let t; const rola = () => { if (calmo || !st.classList.contains("is-playing")) return; clearTimeout(t); m.poe(300, 520); m.vai(300, 520); t = setTimeout(() => m.vai(300, 800), 760); }; new MutationObserver(rola).observe(st, { attributes: true, attributeFilter: ["class"] }); }
  /* retícula: o mesmo desenho, com ponto maior ou menor */
  const rr = document.querySelector("#ponto"); if (rr) { const cs = [...document.querySelectorAll("#ret circle")], base = cs.map(c => +c.getAttribute("r")); rr.addEventListener("input", () => cs.forEach((c, i) => c.setAttribute("r", base[i] * rr.value / 100))); }
  document.querySelectorAll(".swatch-cor").forEach(b => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.dataset.hex); b.dataset.copied = ""; setTimeout(() => delete b.dataset.copied, 1400); } catch {} }));
})();
