/* ==========================================================================
   main.js — números da tela "sobre" e o laço de animação.
   Ordem de carga: data → utils → render → focus → cursor → scroll → main
   ========================================================================== */

(() => {
  const { $, pad, env } = App;

  /* ---------- números entre ( ) ---------- */
  const num = $(".lens .num");
  const lab = $(".lens .lab");
  let index = 0;

  function showStat() {
    const [value, name] = App.stats[index];
    num.textContent = pad(value);
    lab.textContent = name;
  }
  showStat();

  if (!env.reduce) {
    setInterval(() => {
      num.classList.add("out");
      setTimeout(() => {
        index = (index + 1) % App.stats.length;
        showStat();
        num.classList.remove("out");
      }, 450);
    }, 2800);
  }

  /* ---------- laço ---------- */
  function frame(now) {
    App.focus.frame(now);
    App.cursor.frame();
    App.scroll.frame();
    requestAnimationFrame(frame);
  }

  // só mede os títulos depois que a fonte carregou, senão o tamanho sai errado
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => {
    App.focus.start();
    requestAnimationFrame(frame);
  });

  addEventListener("resize", App.focus.layout);
  addEventListener("load", App.focus.layout);
})();
