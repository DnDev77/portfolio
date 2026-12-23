/* ==========================================================================
   scroll.js — contador de telas, item ativo da navegação, parênteses da
   tela "sobre" e entradas ao rolar
   ========================================================================== */

(() => {
  const { $, $$, pad, clamp, env } = App;

  const sections = $$("main section");
  const counter = $("#count");
  const navLinks = $$(".bar nav a");
  const about = $("#about");

  function frame() {
    // tela atual = a última cujo topo já passou do meio da janela
    const mid = innerHeight * .5;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) current = i; });

    const text = `${pad(current + 1)}/${pad(sections.length)}`;
    if (counter.textContent !== text) counter.textContent = text;

    // as telas de projeto (#p-...) contam como "Projetos" na navegação
    // e a tela mobile conta como parte do "Sobre"
    let id = sections[current].id;
    if (id.startsWith("p-")) id = "work";
    if (id === "mobile") id = "about";
    navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));

    // parênteses se afastam quando a tela "sobre" está centralizada
    const r = about.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const open = env.reduce ? 1 : clamp(1 - Math.abs(r.top) / innerHeight);
      about.style.setProperty("--open", open.toFixed(3));
    }
  }

  /* [data-rv] e [data-shot] ganham .in quando entram na janela */
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      reveal.unobserve(e.target);
    });
  }, { threshold: .18 });

  $$("[data-rv], [data-shot]").forEach(el => reveal.observe(el));

  App.scroll = { frame };
})();
