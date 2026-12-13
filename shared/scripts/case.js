/* Guideline Clint — comportamento compartilhado dos cases. Sem dependências. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* índice: gera a lista a partir das seções numeradas */
  const bar = $(".case-bar"), index = $(".case-index"), toggle = $(".case-bar__toggle"), now = $(".case-bar__now");
  const secs = $$("main > section[data-num]");
  if (index) {
    const ol = document.createElement("ol");
    secs.forEach(s => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = "#" + s.id;
      a.innerHTML = `<span>${s.dataset.num}</span>${s.dataset.label}`;
      li.append(a); ol.append(li);
    });
    index.append(ol);
    const setOpen = open => {
      index.dataset.open = open; toggle.setAttribute("aria-expanded", open);
      toggle.querySelector("span").textContent = open ? "Fechar" : "Índice";
    };
    toggle.addEventListener("click", () => setOpen(index.dataset.open !== "true"));
    index.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && index.dataset.open === "true") { setOpen(false); toggle.focus(); } });
  }

  /* seção atual + tema da barra */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const s = en.target;
      if (now) now.textContent = `${s.dataset.num} — ${s.dataset.label}`;
      if (bar) bar.dataset.on = s.matches(".sec--dark, .sec--accent, [data-bar='dark']") ? "dark" : "light";
      $$(".case-index a").forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + s.id));
    });
  }, { rootMargin: "-56px 0px -88% 0px" });
  secs.forEach(s => io.observe(s));

  /* barra de progresso */
  const prog = $(".case-progress");
  if (prog) {
    let raf = 0;
    const upd = () => { raf = 0; const h = document.documentElement; prog.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); upd();
  }

  /* amostras de cor: clique copia o HEX */
  $$(".swatch[data-hex]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.hex); } catch (_) {}
    b.setAttribute("data-copied", ""); setTimeout(() => b.removeAttribute("data-copied"), 1400);
  }));

  /* espécime: controles de peso/tamanho/itálico */
  $$("[data-specimen]").forEach(box => {
    const target = $(box.dataset.specimen);
    $$("input", box).forEach(inp => inp.addEventListener("input", () => {
      const v = inp.value, p = inp.dataset.prop;
      if (p === "wght") target.style.fontWeight = v;
      if (p === "size") target.style.fontSize = v + "px";
      if (p === "italic") target.style.fontStyle = inp.checked ? "italic" : "normal";
      const out = inp.parentElement.querySelector("output"); if (out) out.textContent = v;
    }));
  });

  /* motion: botões de replay reiniciam a animação do alvo */
  $$("[data-replay]").forEach(btn => btn.addEventListener("click", () => {
    const t = $(btn.dataset.replay); if (!t) return;
    t.classList.remove("is-playing"); void t.getBoundingClientRect(); t.classList.add("is-playing");
  }));
  /* toca uma vez quando entra na tela */
  const playOnce = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-playing"); playOnce.unobserve(e.target); } }), { threshold: .45 });
  $$("[data-play-on-view]").forEach(el => reduce ? el.classList.add("is-static") : playOnce.observe(el));
})();

/* ===== Microinterações do Guideline: lettering, cor e contagem ===== */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  const root = document.documentElement;
  /* divide um título em palavras; <em> e outros elementos viram uma peça só, <br> fica */
  const split = el => {
    let i = 0, last = null, glued = false;
    const wrap = node => {
      const w = document.createElement("span"); w.className = "lt-w";
      const inner = document.createElement("span"); inner.className = "lt-i"; inner.style.setProperty("--i", i++);
      w.append(inner); inner.append(node); last = inner; return w;
    };
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); glued = false; return; }
          /* pontuação colada na palavra anterior (", em Bonito", "migalha.") fica na mesma peça */
          if (glued && last) { last.append(document.createTextNode(part)); }
          else frag.append(wrap(document.createTextNode(part)));
          glued = true;
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName === "BR") { glued = false; }
      else if (n.nodeType === 1) {
        const ph = document.createComment(""); n.replaceWith(ph); ph.replaceWith(wrap(n)); glued = true;
      }
    });
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  };
  const titles = [...document.querySelectorAll(".hero__title, .dir-head .display, main > section .sec-title")]
    .filter(t => !t.querySelector(".lt-w") && !t.querySelector(":scope > span") && t.textContent.trim().length < 140);
  if (!titles.length) return;
  root.classList.add("js-letter");
  titles.forEach(split);
  const show = el => el.classList.add("is-in");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { threshold: .25 });
  titles.forEach(t => {
    if (t.closest("header, .hero, [data-enter]")) requestAnimationFrame(() => setTimeout(() => show(t), 150));
    else io.observe(t);
  });
  /* a palavra em destaque do título de abertura muda de cor; o tema pode fixar --cy1..3 */
  document.querySelectorAll(".hero__title em, [data-cycle]").forEach(em => {
    const cs = getComputedStyle(em), ps = getComputedStyle(em.closest("h1, h2") || em.parentElement);
    if (!cs.getPropertyValue("--cy1").trim()) { em.style.setProperty("--cy1", cs.color); em.style.setProperty("--cy2", ps.color); }
    em.setAttribute("data-cycle", "");
  });
  /* números grandes (.nums b) contam de zero quando entram na tela */
  const counters = [...document.querySelectorAll(".nums b")].filter(b => /^\d{1,4}$/.test(b.textContent.trim()));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const b = e.target, end = +b.textContent.trim(), t0 = performance.now(), dur = 900;
    const step = t => { const k = Math.min(1, (t - t0) / dur); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    b.textContent = "0"; requestAnimationFrame(step);
  }), { threshold: .6 });
  counters.forEach(b => { b.classList.add("js-count"); cio.observe(b); });
})();
