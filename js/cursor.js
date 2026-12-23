/* ==========================================================================
   cursor.js — cursor ( ) e prévia de imagem no índice de projetos
   Elementos com data-cur="texto" abrem o cursor com esse rótulo;
   linhas com data-img mostram a prévia.
   ========================================================================== */

(() => {
  const { $, env, pointer } = App;

  const cur = $(".cur");
  const label = $(".cur b");
  const peek = $(".peek");
  const peekImg = $(".peek img");

  if (env.fine) document.documentElement.classList.add("fine");

  let cx = 0, cy = 0;   // cursor (rápido)
  let qx = 0, qy = 0;   // prévia (mais lenta, dá o atraso)
  let started = false;

  function frame() {
    if (pointer.x < 0) return;
    if (!started) {
      started = true;
      cx = qx = pointer.x;
      cy = qy = pointer.y;
      cur.style.opacity = 1;
    }
    cx += (pointer.x - cx) * .28;
    cy += (pointer.y - cy) * .28;
    qx += (pointer.x - qx) * .12;
    qy += (pointer.y - qy) * .12;
    cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    peek.style.transform = `translate(${qx + innerWidth * .14}px, ${qy}px) translate(-50%, -50%)`;
  }

  document.addEventListener("pointerover", e => {
    const hot = e.target.closest("[data-cur]");
    cur.classList.toggle("on", !!hot);
    if (hot) label.textContent = hot.dataset.cur;

    const row = e.target.closest("[data-img]");
    const src = row && row.dataset.img;
    if (src && peekImg.getAttribute("src") !== src) peekImg.src = src;
    peek.classList.toggle("on", !!src);
  });

  addEventListener("pointerdown", () => cur.classList.add("down"));
  addEventListener("pointerup", () => cur.classList.remove("down"));

  App.cursor = { frame };
})();
