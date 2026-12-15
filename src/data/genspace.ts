import type { NewsletterItem, PressItem } from './types';

export const genspaceContent = {
  eyebrow: { pt: 'GenSpace & Comunidade', en: 'GenSpace & Community' },
  title: { pt: 'GenSpace', en: 'GenSpace' },
  intro: {
    pt: 'O GenSpace é o evento da Pollux Space dedicado às tecnologias espaciais emergentes. Reúne estudantes e entusiastas de todo o país em palestras com profissionais do setor e desafios tecnológicos práticos.',
    en: 'GenSpace is Pollux Space’s flagship event dedicated to emerging space technologies, bringing students and enthusiasts from across Portugal together for industry talks and hands-on technical challenges.',
  },
  editions: [
    {
      id: '2024-25',
      badge: { pt: 'Edição I · Realizada', en: 'Edition I · Completed' },
      title: 'GenSpace 2024/25',
      dates: { pt: '18 e 19 de outubro de 2024 · Coimbra', en: 'October 18–19, 2024 · Coimbra' },
      highlights: {
        pt: [
          'Sexta-feira (18/10) — Space Data',
          'Sábado (19/10) — Space Robotics',
          'Dois desafios tecnológicos práticos e palestras de empresas do setor espacial',
          'Destacado na edição 42 da revista da Ordem dos Engenheiros',
        ],
        en: [
          'Friday (Oct 18) — Space Data',
          'Saturday (Oct 19) — Space Robotics',
          'Two hands-on technical challenges and talks from space-sector companies',
          'Featured in issue 42 of the Ordem dos Engenheiros magazine',
        ],
      },
    },
    {
      id: '2025-26',
      badge: { pt: 'Edição II · Em Preparação', en: 'Edition II · Upcoming' },
      title: 'GenSpace 2025/26',
      dates: { pt: 'Coimbra · Programa em breve', en: 'Coimbra · Full program coming soon' },
      highlights: {
        pt: [
          'Palestras, sessões de discussão e networking com profissionais do espaço',
          'Novos desafios práticos abertos a estudantes universitários',
          'Comunicação oficial já em curso nos canais da Pollux Space',
        ],
        en: [
          'Keynotes, panel discussions, and networking with space professionals',
          'New practical challenges open to university students',
          'Official announcements underway on Pollux Space social channels',
        ],
      },
    },
  ],
  ambassador: {
    title: { pt: 'Programa de Embaixadores', en: 'Ambassador Program' },
    description: {
      pt: 'Liga o GenSpace à tua universidade: representa o evento no teu campus, partilha conteúdos e conquista inscrição gratuita, certificado e prémios exclusivos.',
      en: 'Connect GenSpace to your university: represent the event on campus, share updates, and earn free registration, certification, and exclusive rewards.',
    },
    rewards: [
      { count: '10', label: { pt: 'participantes · Bloco de notas GenSpace', en: 'participants · GenSpace notebook' } },
      { count: '20', label: { pt: 'participantes · T-shirt GenSpace', en: 'participants · GenSpace t-shirt' } },
      { count: '40', label: { pt: 'participantes · Garrafa reutilizável GenSpace', en: 'participants · GenSpace reusable bottle' } },
    ],
  },
  socialAction: {
    eyebrow: { pt: 'Ação Social', en: 'Social Outreach' },
    title: { pt: 'Ciência e Espaço para Todos', en: 'Science & Space for Everyone' },
    initiatives: [
      {
        name: 'Fundação Vítor Baía',
        description: {
          pt: 'Criada em junho de 2004 para apoiar crianças e jovens em situação de necessidade. A Pollux organiza oficinas científicas práticas e divertidas para despertar a curiosidade pelo espaço.',
          en: 'Founded in June 2004 to support children and youth in need. Pollux hosts fun, hands-on science and space workshops to spark curiosity.',
        },
        events: [
          { date: '30/11/2024', label: { pt: 'Paraquedas e Roda Giroscópica', en: 'Parachutes & Gyroscopic Wheel' } },
          { date: '11/05/2024', label: { pt: 'Construção e Lançamento de Foguetões', en: 'Rocket Building & Launch' } },
          { date: '25/11/2023', label: { pt: 'Experiência da Queda do Ovo', en: 'Egg Drop Experiment' } },
        ],
      },
      {
        name: 'Share-a-Toy',
        description: {
          pt: 'Participação ativa da comunidade Pollux Space na iniciativa solidária de reparação e doação de brinquedos (dezembro de 2026), juntando competências técnicas e impacto social direto.',
          en: 'Active participation by Pollux Space members in the charitable toy-repair and donation initiative (December 2026), combining technical skills with direct community impact.',
        },
        events: [
          { date: '02/12/2026', label: { pt: 'Sessão de reparação de brinquedos', en: 'Toy repair workshop' } },
          { date: '05/12/2026', label: { pt: 'Atividade social no Departamento de Física', en: 'Community activity at the Physics Department' } },
        ],
      },
    ],
  },
  pressTitle: { pt: 'Imprensa & Media', en: 'Press & Media' },
  newslettersTitle: { pt: 'Newsletters', en: 'Newsletters' },
};

export const newslettersData: NewsletterItem[] = [
  {
    id: 'nl-2425-2',
    label: { pt: 'Newsletter 2024/2025 · 2.º Semestre', en: 'Newsletter 2024/2025 · 2nd Semester' },
    period: '2025-07',
    href: '/docs/Newsletter-2425-2sem.pdf',
  },
  {
    id: 'nl-2425-1',
    label: { pt: 'Newsletter 2024/2025 · 1.º Semestre', en: 'Newsletter 2024/2025 · 1st Semester' },
    period: '2025-03',
    href: '/docs/Newsletter-2425-1sem.pdf',
  },
  {
    id: 'nl-2324',
    label: { pt: 'Newsletter 2023/2024', en: 'Newsletter 2023/2024' },
    period: '2024',
    href: '/docs/Newsletter-2324.pdf',
  },
];

export const pressData: PressItem[] = [
  {
    id: 'as-beiras-geminus',
    year: '2024',
    outlet: 'Diário As Beiras',
    title: {
      pt: 'Balão lançado do aeródromo atingiu a estratosfera',
      en: 'Balloon launched from airfield reached the stratosphere',
    },
    summary: {
      pt: 'Reportagem sobre o lançamento do balão estratosférico Geminus a 22 de outubro de 2024.',
      en: 'Coverage of the Geminus stratospheric balloon launch on October 22, 2024.',
    },
    url: 'https://www.asbeiras.pt/balao-lancado-do-aerodromo-atingiu-a-estratosfera/',
  },
  {
    id: 'tvaac-geminus',
    year: '2024',
    outlet: 'tvAAC',
    title: {
      pt: 'Entrevista sobre o lançamento do Geminus',
      en: 'Interview on the Geminus launch',
    },
    summary: {
      pt: 'A equipa explica o desenvolvimento e operação do Geminus no Aeródromo Municipal de Antanhol.',
      en: 'The team explains the development and operation of Geminus at Antanhol Municipal Airfield.',
    },
    url: 'https://www.youtube.com/watch?v=0VWWND0U9bs',
  },
  {
    id: 'oe-genspace',
    year: '2024',
    outlet: 'Ordem dos Engenheiros',
    title: {
      pt: 'GenSpace na revista da Ordem dos Engenheiros (ed. 42)',
      en: 'GenSpace featured in Ordem dos Engenheiros magazine (issue 42)',
    },
    summary: {
      pt: 'Artigo dedicado ao primeiro evento organizado pela Pollux focado em New Space e sustentabilidade espacial.',
      en: 'Article highlighting Pollux’s first flagship event focused on New Space and space sustainability.',
    },
    url: 'https://mkt.oep.pt/vl/5c17c564e133775aad666d7a-79a52dbb8179d5d0eI1e1ibPFe24Hie6b26a0477a',
  },
  {
    id: 'podsac',
    year: '2024',
    outlet: 'PODSAC',
    title: {
      pt: 'À Descoberta da Pollux',
      en: 'Discovering Pollux',
    },
    summary: {
      pt: 'Episódio de podcast (22 maio 2024) sobre a nossa júnior iniciativa e projetos em Coimbra.',
      en: 'Podcast episode (May 22, 2024) introducing our junior initiative and projects in Coimbra.',
    },
    url: 'https://open.spotify.com/episode/1wMcMGz55uv9uxNdqTMzh3?si=68c83a587eca4545',
  },
  {
    id: 'ipn',
    year: '2024',
    outlet: 'IPN',
    title: {
      pt: 'Visita técnica ao Instituto Pedro Nunes',
      en: 'Technical visit to Instituto Pedro Nunes',
    },
    summary: {
      pt: 'Visita conjunta da Pollux e do CIAAC ao Instituto Pedro Nunes a 28 de fevereiro de 2024.',
      en: 'Joint visit by Pollux and CIAAC to Instituto Pedro Nunes on February 28, 2024.',
    },
    url: 'https://www.ipn.pt/noticias/noticia/3783?uri=%2F',
  },
  {
    id: 'ruc-excelscior',
    year: '2023',
    outlet: 'RUC · Olhó Robot',
    title: {
      pt: 'Episódio #20 — ERA Chair EXCELScIOR',
      en: 'Episode #20 — ERA Chair EXCELScIOR',
    },
    summary: {
      pt: 'Apresentação na Rádio Universidade de Coimbra (23 maio 2023).',
      en: 'Presentation on Rádio Universidade de Coimbra (May 23, 2023).',
    },
    url: 'https://www.ruc.pt/podcast/olho-robot/20-pollux',
  },
  {
    id: 'campeao-thestias',
    year: '2022',
    outlet: 'Campeão das Províncias',
    title: {
      pt: 'Estudantes da UC lançam o primeiro projeto para o espaço',
      en: 'UC students launch their first space project',
    },
    summary: {
      pt: 'Notícia do lançamento inaugural do balão Thestias a 21 de dezembro de 2022.',
      en: 'News coverage of the inaugural Thestias balloon launch on December 21, 2022.',
    },
    url: 'https://www.campeaoprovincias.pt/2022/12/21/estudantes-da-universidade-de-coimbra-lancam-o-primeiro-projecto-para-o-espaco/',
  },
  {
    id: 'ndc-thestias',
    year: '2022',
    outlet: 'Notícias de Coimbra',
    title: {
      pt: 'Balão lançado pelos estudantes da UC aterra em Ceira',
      en: 'Balloon launched by UC students lands in Ceira',
    },
    summary: {
      pt: 'Cobertura em direto do voo e recuperação do Thestias.',
      en: 'Live coverage of the Thestias flight and recovery.',
    },
    url: 'https://www.noticiasdecoimbra.pt/balao-lancado-pelos-estudantes-da-universidade-de-coimbra-aterra-em-ceira-com-videos/',
  },
];
