/* ==========================================================================
   focus.js — títulos gigantes: ajuste de tamanho e desfoque que segue o mouse
   ========================================================================== */

(() => {
  const { $$, clamp, env, pointer } = App;

  /* cada letra vira um <span class="ch"> pra poder desfocar sozinha */
  $$(".big .ln").forEach(line => {
    const text = line.textContent;
    line.textContent = "";
    for (const char of text) {
      const span = document.createElement("span");
      span.className = "ch";
      span.setAttribute("aria-hidden", "true");
      span.textContent = char === " " ? "\u00a0" : char;
      line.appendChild(span);
    }
  });

  const heads = $$("[data-focus]").map((el, i) => ({
    el, i,
    chars: $$(".ch", el),
    pos: [],      // centro de cada letra, relativo ao título
    last: [],     // último desfoque aplicado (evita escrever estilo à toa)
    w: 0, h: 0, fs: 100,
    fx: null, fy: null,
    visible: false,
  }));

  heads.forEach(h => {
    new IntersectionObserver(([e]) => { h.visible = e.isIntersecting; }, { rootMargin: "80px" }).observe(h.el);
  });

  /* a fonte é monoespaçada: basta medir o avanço de uma letra uma vez */
  let advance = .62;
  function measureAdvance() {
    const probe = document.createElement("span");
    probe.className = "big";
    probe.style.cssText = "position:absolute;visibility:hidden;font-size:100px;white-space:nowrap";
    probe.textContent = "MMMMMMMMMM";
    document.body.appendChild(probe);
    advance = probe.getBoundingClientRect().width / 1000;
    probe.remove();
  }

  /* data-fit = nº de letras que devem caber na largura; data-cap = teto em fração da altura da janela */
  function layout() {
    $$("[data-fit]").forEach(el => {
      const parent = el.parentElement;
      const width = parent.clientWidth - parseFloat(getComputedStyle(parent).paddingLeft) * 2;
      const size = Math.min(innerHeight * +el.dataset.cap, width / (+el.dataset.fit * advance));
      el.style.fontSize = size + "px";
    });

    heads.forEach(h => {
      const r = h.el.getBoundingClientRect();
      h.w = r.width;
      h.h = r.height;
      h.fs = parseFloat(getComputedStyle(h.el).fontSize);
      h.pos = h.chars.map(c => {
        const b = c.getBoundingClientRect();
        return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top];
      });
    });
  }

  let t0 = performance.now();

  /* onde está o ponto de foco de um título neste quadro */
  function target(h, rect, t, live) {
    if (env.reduce) return [h.w * .12, h.h * .3];
    if (live) return [pointer.x - rect.left, pointer.y - rect.top];
    if (env.fine) {
      // mouse parado: o foco passeia sozinho
      return [h.w * (.5 + .48 * Math.sin(t * .55 + h.i * 1.7)), h.h * (.5 + .4 * Math.sin(t * .37 + h.i))];
    }
    // toque: o foco atravessa o título conforme a rolagem
    const k = clamp(1 - (rect.top + h.h / 2) / innerHeight);
    return [h.w * (.1 + k * 1.1), h.h / 2];
  }

  function frame(now) {
    const t = (now - t0) / 1000;
    const intro = clamp(1 - (now - t0 - 250) / 1500);   // abertura: tudo desfocado até "achar o foco"
    const live = env.fine && now - pointer.movedAt < 2600;

    for (const h of heads) {
      if (!h.visible) continue;

      const [tx, ty] = target(h, h.el.getBoundingClientRect(), t, live);
      if (h.fx === null) { h.fx = tx; h.fy = ty; }
      h.fx += (tx - h.fx) * .09;
      h.fy += (ty - h.fy) * .09;

      const sharp = h.fs * .75;                        // raio totalmente nítido
      const falloff = Math.max(h.w * .42, h.fs * 2.6); // distância até o desfoque máximo
      const max = h.fs * .075;

      for (let i = 0; i < h.chars.length; i++) {
        const dx = h.pos[i][0] - h.fx;
        const dy = (h.pos[i][1] - h.fy) * .7;
        const k = clamp((Math.hypot(dx, dy) - sharp) / falloff);
        const blur = Math.round((Math.pow(k, 1.25) * max + intro * intro * h.fs * .11) * 5) / 5;
        if (blur === h.last[i]) continue;
        h.last[i] = blur;
        h.chars[i].style.filter = blur < .3 ? "none" : `blur(${blur}px)`;
      }
    }
  }

  App.focus = {
    frame,
    layout,
    start() {
      measureAdvance();
      layout();
      t0 = performance.now();
    },
  };
})();
