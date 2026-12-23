/* ==========================================================================
   render.js — monta stack, índice e telas de projeto a partir de data.js
   ========================================================================== */

(() => {
  const { $, pad, data } = App;
  const { projects, stack } = data;

  const status = p => (p.github ? "Open source" : p.url ? "No ar" : "Privado");

  const link = (href, label) =>
    `<a class="lk" href="${href}" target="_blank" rel="noopener" data-cur="↗"><span>( ↗ )</span><u>${label}</u></a>`;

  const shot = (src, alt) =>
    `<figure class="shot" data-shot><img src="${src}" alt="${alt}" loading="lazy"></figure>`;

  function stackColumn([layer, techs]) {
    const items = techs.map(([name, level]) => `<li class="c${level}">${name}</li>`).join("");
    return `<div><h4>${layer}</h4><ul>${items}</ul></div>`;
  }

  function indexRow(p, i) {
    return `
      <a href="#p-${p.id}" data-cur="ver" data-img="${p.img || ""}">
        <span class="dim">${pad(i + 1)}</span>
        <span class="t">${p.title}</span>
        <span class="m">${p.medium}</span>
        <span class="st dim">${status(p)}</span>
        <span>( ↗ )</span>
      </a>`;
  }

  function projectScreen(p, i) {
    const longest = Math.max(...p.lines.map(l => l.length));
    const links = [
      p.url && link(p.url, "Visitar projeto"),
      p.github && link(p.github, "Ver código"),
    ].filter(Boolean).join("") || `<span class="dim">Projeto privado</span>`;

    const stackList = p.stack.length
      ? `<br><br><span class="dim">${p.stack.join("<br>")}</span>`
      : "";

    const more = (p.more || []).map((src, n) => shot(src, `${p.title}, tela ${n + 2}`)).join("");

    return `
      <section class="s d pj" id="p-${p.id}">
        <h2 class="big" data-focus data-fit="${Math.max(longest, 9)}" data-cap=".21" aria-label="${p.title}">
          ${p.lines.map(l => `<div class="ln">${l}</div>`).join("")}
        </h2>
        <div class="info">
          <div class="body" data-rv><p>${p.text}</p></div>
          <div class="k meta dim">${pad(i + 1)}/${pad(projects.length)}</div>
          <div class="v meta">${p.medium}<br>${status(p)}${stackList}</div>
        </div>
        <div class="grow"></div>
        <div class="foot meta">
          <div class="c-1-7">Daniel Angelo × Dnzx Systems</div>
          <div class="c-8-12 links">${links}</div>
        </div>
        ${p.img ? shot(p.img, `Tela do projeto ${p.title}`) : ""}
        ${more ? `<div class="shots">${more}</div>` : ""}
      </section>`;
  }

  $("#stack").innerHTML = Object.entries(stack).map(stackColumn).join("");
  $("#idx").innerHTML = projects.map(indexRow).join("");
  $("#projects").innerHTML = projects.map(projectScreen).join("");

  /* números que alternam entre os parênteses da tela "sobre" */
  App.stats = [
    [Object.values(stack).flat().length, "tecnologias"],
    [projects.length, "projetos"],
    [projects.filter(p => p.github).length, "open source"],
  ];
})();
