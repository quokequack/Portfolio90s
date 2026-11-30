# Portfólio TV90

Abra `portfolio-tv90.html` no navegador. Não é necessário instalar dependências ou executar um build. Para publicar, envie o HTML junto com a pasta `assets`, mantendo a estrutura.

## Organização

```text
portfolio-tv90.html             Entrada da página e carregamento dos arquivos
assets/
  css/portfolio-tv90.css        Estilos globais, animações e movimento reduzido
  images/                      Imagens PNG extraídas do HTML original
  js/
    app.js                     Composição e ordem das seções
    data/content.js            Projetos, experiências, cursos, links e filtros
    utils.js                   Escape de texto e formatação de números
    components/
      header.js                Navegação entre os canais
      hero.js                  Apresentação
      television.js            TV com animação de chuvisco e tela CRT
      about.js                 Sobre e stack
      projects.js              Locadora e controles de filtro
      experience.js            Grade de programação
      education.js             Formação
      contact.js               Contato e celular
      footer.js                Rodapé
      decorations.js           Faixa VCR, xadrez e divisórias
      ui.js                    Fitas, cartões, teclas e outros elementos reutilizáveis
    behaviors/
      clocks.js                Timecode e relógio do celular
      project-filters.js       Filtros e renumeração das fitas
```

## Como editar

- Altere os dados em `assets/js/data/content.js`. Os componentes geram os cartões a partir dessas listas.
- Altere o conteúdo e a estrutura de uma seção no arquivo correspondente em `components`.
- Altere elementos repetidos em `components/ui.js`.
- Altere a ordem das seções em `assets/js/app.js`.

Os componentes são funções que retornam HTML, sem elementos extras envolvendo as seções. As classes, os estilos de layout, os textos e os links existentes foram preservados, incluindo os campos ainda pendentes de preenchimento.

Os scripts usam um único namespace, `window.PortfolioTV90`, e carregam com `defer` na ordem declarada no HTML: dados, utilitários, componentes, comportamentos e composição. Essa organização permite abrir a página diretamente por `file://`. Ao adicionar um componente, declare seu script antes de `app.js` e depois de suas dependências.

Os estilos específicos permanecem nos templates para preservar o layout; os estilos compartilhados e as animações estão no CSS. As imagens foram extraídas do base64 sem recompressão. As fontes continuam sendo carregadas pelo Google Fonts, como no original.
