/* ==========================================================================
   data.js — todo o conteúdo editável do site.
   Para adicionar um projeto, inclua um item em `projects`; o índice, a tela
   e o contador se ajustam sozinhos.
   ========================================================================== */

window.App = window.App || {};

App.data = {
  links: {
    linkedin: "https://www.linkedin.com/in/dnzxdevop/",
    github: "https://github.com/DnDev77",
  },

  /* [nome, nível] — 1 principal, 2 proficiente, 3 familiar */
  stack: {
    "Linguagens": [["TypeScript", 1], ["Javascript", 1], ["Go", 1], ["Java", 1], ["C#", 2], ["Lua", 2]],
    "Front-end":  [["React", 1], ["Next.js", 1], ["Tailwind", 2], ["CSS", 2], ["Styled Comp.", 2]],
    "Mobile":     [["Flutter", 2], ["Dart", 2], ["Android", 2], ["iOS", 2]],
    "Back-end":   [["Express", 1], ["Fastify", 1], ["Nest", 1], ["GraphQL", 3]],
    "Dados":      [["MySQL", 2], ["Supabase", 2], ["PostgreSQL", 3]],
    "Infra":      [["PM2", 3], ["Vercel", 3], ["Nginx", 3]],
  },

  /*
    id      âncora da tela (#p-<id>)
    lines   título gigante, uma linha por item (mantenha até ~10 caracteres)
    img     tela principal · more: telas extras (opcional)
    url     site no ar (opcional) · github: repositório (opcional)
  */
  projects: [
    {
      id: "prisma",
      lines: ["(PRISMA", "SHELL.)"],
      title: "Prisma Shell",
      medium: "Shell para Windows 10",
      text: "Um shell novo para o Windows 10, feito para quem programa e joga. Dock no lugar da barra de tarefas, busca no centro da tela, ilha que mostra o que os agentes de IA estão fazendo e um visual escuro de vidro, na cor de destaque que você escolher.",
      img: "assets/projects/prisma.webp",
      more: [
        "assets/projects/prisma-search-answer.webp",
        "assets/projects/prisma-customize.webp",
        "assets/projects/prisma-hub.webp",
      ],
      url: "https://dndev77.github.io/prisma-landing/",
      github: "https://github.com/DnDev77/prisma-shell",
      stack: ["C#", "WPF", ".NET Framework 4.8"],
    },
    {
      id: "centralcity",
      lines: ["(CENTRAL", "CITY.)"],
      title: "Central City Website",
      medium: "Website completo",
      text: "Plataforma web em Next.js com Styled-Components, painel de usuário integrado e loja virtual para compra de benefícios e moedas virtuais.",
      img: "assets/projects/centralcity.png",
      url: "https://centralcity.gg",
      stack: ["Next.js", "React", "Styled Comp."],
    },
    {
      id: "analytics",
      lines: ["(ANALYTICS", "SYSTEM.)"],
      title: "Analytics System",
      medium: "Sistema de captação de dados",
      text: "Sistema de analytics para monitorar retenção, engajamento, conversão, usuários ativos, picos de acesso e funil de drop-off.",
      img: "assets/projects/analytics.png",
      stack: [],
    },
    {
      id: "checkout",
      lines: ["(CHECKOUT", "IN-GAME.)"],
      title: "Sistema de checkout",
      medium: "Checkout in-game",
      text: "Sistema de checkout dentro da plataforma FiveM, onde jogadores fazem pagamentos diretamente dentro do jogo.",
      img: "assets/projects/checkout.png",
      stack: ["Lua"],
    },
    {
      id: "musicapi",
      lines: ["(MUSIC", "API.)"],
      title: "Music API REST",
      medium: "API REST de músicas",
      text: "API REST em Node.js para busca e obtenção de metadados de músicas utilizando a YouTube Data API v3.",
      img: "assets/projects/music.png",
      github: "https://github.com/DnDev77/api_music",
      stack: ["Javascript", "Express", "MySQL", "PM2"],
    },
    {
      id: "cdn",
      lines: ["(BASIC", "CDN.)"],
      title: "Basic CDN",
      medium: "Content Delivery Network",
      text: "Servidor simples para upload, gerenciamento e entrega de imagens com redimensionamento dinâmico.",
      img: "assets/projects/cdn.png",
      github: "https://github.com/DnDev77/content-delivery-network",
      stack: ["Javascript", "Express", "PM2"],
    },
    {
      id: "httpfivem",
      lines: ["(HTTP ×", "FIVEM.)"],
      title: "API HTTP para FiveM",
      medium: "Integração FiveM",
      text: "Sistema de API HTTP configurável para servidor FiveM com integração vRP.",
      img: "assets/projects/httpfivem.png",
      github: "https://github.com/DnDev77/http-api-server",
      stack: ["Lua"],
    },
    {
      id: "portfolio",
      lines: ["(ESTE", "SITE.)"],
      title: "Portfólio",
      medium: "Este site",
      text: "Bom, você está vendo ele nesse exato momento!",
      github: "https://github.com/DnDev77/portfolio",
      stack: ["HTML", "CSS", "Javascript"],
    },
  ],
};
