# Portfólio — Daniel Angelo

Site estático, sem build e sem dependências: HTML, CSS e JavaScript puro.
No ar em [dnzxsystems.site](https://dnzxsystems.site).

## Rodar

Abra o `index.html` no navegador.

## Estrutura

| Caminho | O que tem |
| --- | --- |
| `index.html` | Marcação das telas fixas |
| `css/base.css` | Cores, fontes, reset e tipografia |
| `css/components.css` | Barra fixa, cursor, prévia, grade de rodapé, links |
| `css/sections.css` | Estilo de cada tela, na ordem da página |
| `js/data.js` | Todo o conteúdo: links, stack e projetos |
| `js/render.js` | Monta stack, índice e telas de projeto a partir dos dados |
| `js/focus.js` | Tamanho dos títulos e o desfoque que segue o mouse |
| `js/cursor.js` | Cursor `( )` e prévia do índice |
| `js/scroll.js` | Contador, navegação ativa e entradas ao rolar |
| `js/main.js` | Números da tela "sobre" e o laço de animação |
| `assets/projects/` | Telas dos projetos |

## Adicionar um projeto

Inclua um item em `projects` no `js/data.js`. O índice, a tela do projeto e o
contador se ajustam sozinhos.

A versão anterior do site (Next.js) continua no histórico do git.
