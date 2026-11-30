// Conteúdo editável dos componentes, preservado do HTML original.
window.PortfolioTV90 = {
  components: {},
  behaviors: {},
  utils: {},
  data: {
    colors: [
      '#FFF6FA',
      '#FFB8D6',
      '#FF5FA2',
      '#F3C6F0',
      '#39FF5A',
      '#2E43D8',
      '#B0124F',
      '#120A0E',
    ],
    navigation: [
      {
        href: '#sobre',
        label: 'CH01 sobre',
      },
      {
        href: '#projetos',
        label: 'CH02 projetos',
      },
      {
        href: '#experiencia',
        label: 'CH03 experiência',
      },
      {
        href: '#educacao',
        label: 'CH04 educação',
      },
      {
        href: '#contato',
        label: 'CH05 contato',
      },
    ],
    filters: [
      {
        value: 'todos',
        label: '▶ todas',
      },
      {
        value: 'web',
        label: '▶▶ web apps',
      },
      {
        value: 'impacto',
        label: '● impacto social',
      },
      {
        value: 'dados',
        label: '● dados',
      },
    ],
    projects: [
       {
        name: 'Lamarr',
        kind: 'web',
        url: 'https://github.com/quokequack/Lamarr',
        color: '#2E43D8',
        category: 'WEB APP',
        description:
          'Um site que gera trilhas de aprendizado usando a API do ChatGPT para organizar os estudos, passo a passo.',
        tags: ['Vue.js', 'Educação'],
      },
      {
        name: 'DataLens',
        kind: 'dados',
        url: 'https://github.com/quokequack/datalens',
        color: '#FF5FA2',
        category: 'DADOS',
        description:
          'Ferramenta de leitura e análise quantitativa de planilhas.',
        tags: ['Planilhas', 'MIT'],
      },
      {
        name: 'Workinhoo',
        kind: 'web',
        url: 'https://github.com/quokequack/Workinhoo',
        color: '#F3C6F0',
        category: 'WEB APP',
        description:
          'Marketplace de trabalhos informais. Projeto Integrador do bacharelado em Sistemas de Informação, com front em Vue e API em PHP.',
        tags: ['Vue.js', 'PHP', 'API'],
      },
      {
        name: 'Faxininha',
        kind: 'dados',
        url: 'https://github.com/quokequack/faxininha',
        color: '#FF5FA2',
        category: 'DADOS',
        description:
          'Um gerador de código sujo utilizando a api do ChatGPT para treinar refatoração.',
        tags: ['Refatoração', 'Estruturas de Dados', 'MIT'],
      },
      {
        name: 'LGPDoc',
        kind: 'impacto',
        url: 'https://github.com/quokequack/LGPDoc.github.io',
        color: '#2E43D8',
        category: 'IMPACTO SOCIAL',
        description:
          'Um "doutorzinho" que inspeciona sites em busca de fraquezas e não conformidades com a LGPD e a ANPD. Feito com GitHub Spec-Kit.',
        tags: ['TypeScript', 'LGPD', 'Spec-Kit'],
      },
      {
        name: 'Pick Me',
        kind: 'web',
        url: 'https://github.com/quokequack/PickMe',
        color: '#F3C6F0',
        category: 'WEB APP',
        description:
          'Jogo web em que você escolhe seu anime favorito entre duas opções — criado para praticar estruturas de dados e algoritmos.',
        tags: ['Vue.js', 'DSA', 'MIT'],
      },
    ],
    education: [
      {
        playback: 'PLAY ▶',
        channel: 'SP',
        title: 'BACHARELADO EM SISTEMAS DE INFORMAÇÃO',
        institution: 'IFAL · Instituto Federal de Alagoas',
        description:
          'Consolidando meus conhecimentos em computação. No último período criei um Data Warehouse que analise se a sociopolítica presente em One Piece corresponde aos acontecimentos do mundo real.',
        period: '2024 → 2028',
        ongoing: true,
      },
      {
        playback: 'STOP ◼',
        channel: 'CH04',
        title: 'TÉCNICO EM DESENVOLVIMENTO DE SISTEMAS',
        institution: 'IFAL · Instituto Federal de Alagoas',
        description:
          'Base em lógica, banco de dados e desenvolvimento web que levou à carreira com PHP e JavaScript.',
        period: '2020 → 2023',
        ongoing: false,
      },
    ],
    socialLinks: [
      {
        key: '1',
        label: 'LinkedIn',
        handle: 'in/alaquoke',
        url: 'https://www.linkedin.com/in/alaquoke/',
      },
      {
        key: '2',
        label: 'GitHub',
        handle: '@quokequack',
        url: 'https://github.com/quokequack',
      },
      {
        key: '3',
        label: 'Instagram',
        handle: 'alaquoke',
        url: 'https://www.instagram.com/alaquoke',
      },
      {
        key: '4',
        label: 'Letterboxd',
        handle: 'alaquoke',
        url: 'https://letterboxd.com/alaquoke',
      },
    ],
    experiences: [
      {
        period: '2023 → AGORA',
        active: true,
        title: 'Desenvolvedora de Software',
        organization: 'G4F · Maceió, AL',
        description:
          'Desenvolvimento de sistemas web com Laravel no back-end e Vue.js + Vuetify no front-end, com versionamento e fluxo de trabalho no GitLab.',
        skills: ['Laravel', 'Vue.js', 'Vuetify', 'GitLab'],
      },
      {
        period: '2022 → 2023',
        active: false,
        title: 'Desenvolvedora de Software',
        organization: 'Secretaria Municipal de Saúde de Maceió · Maceió',
        description:
          'Desenvolvimento de sistemas web com Laravel, com foco mais especificamente em suporte à sistemas legados.',
        skills: [],
      },
    ],
  },
};
