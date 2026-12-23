/* ==========================================================================
   utils.js — atalhos usados pelos outros arquivos
   ========================================================================== */

App.$ = (sel, root = document) => root.querySelector(sel);
App.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];

App.pad = n => String(n).padStart(2, "0");
App.clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

App.env = {
  reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
  fine: matchMedia("(pointer: fine)").matches,
};

/* posição do mouse, compartilhada entre foco e cursor */
App.pointer = { x: -1, y: -1, movedAt: 0 };

addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  App.pointer.x = e.clientX;
  App.pointer.y = e.clientY;
  App.pointer.movedAt = performance.now();
}, { passive: true });
