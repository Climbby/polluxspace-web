import type { Localized } from './types';

export const siteMeta = {
  brand: 'Pollux Space',
  legalName: 'Associação Pollux – Tecnologias Espaciais',
  founded: 2021,
  location: {
    pt: 'Departamento de Física, Universidade de Coimbra · Rua Larga, 3004-516 Coimbra',
    en: 'Department of Physics, University of Coimbra · Rua Larga, 3004-516 Coimbra',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Departamento+de+F%C3%ADsica+Universidade+de+Coimbra+Rua+Larga&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapDirectUrl:
    'https://maps.google.com/?q=Departamento+de+F%C3%ADsica,+Universidade+de+Coimbra,+Rua+Larga',
  emails: {
    general: 'presidencia@polluxspace.pt',
    commercial: 'comercial@polluxspace.pt',
    recruitment: 'recursoshumanos@polluxspace.pt',
  },
  phones: [
    { label: { pt: 'Presidência', en: 'Presidency' }, number: '+351 961 128 809' },
    { label: { pt: 'Vice-Presidência', en: 'Vice-Presidency' }, number: '+351 925 992 823' },
  ],
  socials: {
    instagram: 'https://instagram.com/pollux_space',
    linkedin: 'https://www.linkedin.com/company/polluxtecnologias/',
    github: 'https://github.com/PolluxSpace',
  },
};

export interface NavItemConfig {
  id: string;
  label: Localized;
  path?: string;
  children?: { path: string; label: Localized }[];
}

export const navStructure: NavItemConfig[] = [
  { id: 'home', path: '/', label: { pt: 'Início', en: 'Home' } },
  {
    id: 'about',
    label: { pt: 'Sobre', en: 'About' },
    children: [
      { path: '/historia', label: { pt: 'A Nossa História', en: 'Our History' } },
      { path: '/equipa', label: { pt: 'A Nossa Equipa', en: 'Our Team' } },
      { path: '/documentos', label: { pt: 'Documentos', en: 'Documents' } },
    ],
  },
  { id: 'projects', path: '/projetos', label: { pt: 'Projetos', en: 'Projects' } },
  { id: 'services', path: '/servicos', label: { pt: 'Serviços', en: 'Services' } },
  {
    id: 'community',
    label: { pt: 'Comunidade', en: 'Community' },
    children: [
      { path: '/genspace', label: { pt: 'GenSpace', en: 'GenSpace' } },
      { path: '/acao-social', label: { pt: 'Ação Social & Imprensa', en: 'Social Action & Press' } },
    ],
  },
  { id: 'recruitment', path: '/recrutamento', label: { pt: 'Recrutamento', en: 'Recruitment' } },
  { id: 'contacts', path: '/contactos', label: { pt: 'Contactos', en: 'Contacts' } },
];

export const footerNavLinks: { path: string; label: Localized }[] = [
  { path: '/', label: { pt: 'Início', en: 'Home' } },
  { path: '/historia', label: { pt: 'História', en: 'History' } },
  { path: '/equipa', label: { pt: 'Equipa', en: 'Team' } },
  { path: '/documentos', label: { pt: 'Documentos', en: 'Documents' } },
  { path: '/projetos', label: { pt: 'Projetos', en: 'Projects' } },
  { path: '/servicos', label: { pt: 'Serviços', en: 'Services' } },
  { path: '/genspace', label: { pt: 'GenSpace', en: 'GenSpace' } },
  { path: '/acao-social', label: { pt: 'Ação Social & Imprensa', en: 'Social Action & Press' } },
  { path: '/recrutamento', label: { pt: 'Recrutamento', en: 'Recruitment' } },
  { path: '/contactos', label: { pt: 'Contactos', en: 'Contacts' } },
];

export const homeContent = {
  hero: {
    eyebrow: {
      pt: 'Júnior Iniciativa · Universidade de Coimbra',
      en: 'Junior Initiative · University of Coimbra',
    },
    title: {
      pt: 'Tecnologias do Espaço',
      en: 'Space Technologies',
    },
    subtitle: {
      pt: 'Um espaço para crescer',
      en: 'A space to grow',
    },
    description: {
      pt: 'Desenvolvemos balões estratosféricos, eletrónica de voo e projetos de engenharia espacial guiados por normas ECSS — aproximando estudantes da indústria real em Coimbra.',
      en: 'We build stratospheric balloons, flight electronics, and space engineering projects guided by ECSS standards — bridging students and real industry in Coimbra.',
    },
    primaryCta: {
      pt: 'Explorar Projetos',
      en: 'Explore Projects',
    },
    secondaryCta: {
      pt: 'Junta-te à Pollux',
      en: 'Join Pollux',
    },
    partnerLink: {
      pt: 'Para empresas e parceiros →',
      en: 'For companies and partners →',
    },
    photoCaption: {
      pt: 'Missão estratosférica · Coimbra, Portugal',
      en: 'Stratospheric mission · Coimbra, Portugal',
    },
  },
  impactStats: [
    { value: '2021', label: { pt: 'Ano de fundação', en: 'Founded' } },
    { value: '3+', label: { pt: 'Balões estratosféricos', en: 'Stratospheric balloons' } },
    { value: '15', label: { pt: 'Projetos documentados', en: 'Documented projects' } },
    { value: 'DF · UC', label: { pt: 'Departamento de Física, Coimbra', en: 'Department of Physics, Coimbra' } },
  ],
  featuredProjects: {
    eyebrow: { pt: 'Engenharia em Ação', en: 'Engineering in Action' },
    title: { pt: 'Projetos em Destaque', en: 'Featured Projects' },
    description: {
      pt: 'Do lançamento de balões estratosféricos à colaboração direta com laboratórios e indústria.',
      en: 'From stratospheric balloon launches to direct collaboration with research labs and industry.',
    },
    cta: { pt: 'Ver todos os projetos', en: 'View all projects' },
  },
  audiences: {
    eyebrow: { pt: 'Como Atuamos', en: 'What We Do' },
    title: { pt: 'Três frentes, um só objetivo', en: 'Three fronts, one mission' },
    cards: [
      {
        title: { pt: 'Serviços para Empresas', en: 'Services for Companies' },
        description: {
          pt: 'Testes em alta altitude, comunicação e telemetria, análise de dados e engenharia aplicada segundo normas ECSS.',
          en: 'High-altitude testing, communication and telemetry, data analysis, and applied engineering following ECSS standards.',
        },
        cta: { pt: 'Conhecer serviços', en: 'Explore services' },
        to: '/servicos',
      },
      {
        title: { pt: 'GenSpace & Educação', en: 'GenSpace & Education' },
        description: {
          pt: 'Evento nacional de tecnologias espaciais emergentes e ações educativas com a Fundação Vítor Baía e Share-a-Toy.',
          en: 'National event on emerging space technologies plus educational outreach with Fundação Vítor Baía and Share-a-Toy.',
        },
        cta: { pt: 'Explorar GenSpace', en: 'Explore GenSpace' },
        to: '/genspace',
      },
      {
        title: { pt: 'Recrutamento UC', en: 'UC Recruitment' },
        description: {
          pt: 'Aberto a estudantes de qualquer faculdade da Universidade de Coimbra. Aprende em projetos reais, sem horário rígido.',
          en: 'Open to students from any faculty at the University of Coimbra. Learn on real projects with flexible schedules.',
        },
        cta: { pt: 'Candidatar-se', en: 'Apply now' },
        to: '/recrutamento',
      },
    ],
  },
  values: {
    eyebrow: { pt: 'Os Nossos Valores', en: 'Our Values' },
    title: { pt: 'O que nos move', en: 'What we stand for' },
    items: [
      {
        title: { pt: 'Rigor Técnico', en: 'Technical Rigor' },
        description: {
          pt: 'Adotamos normas ECSS, revisões formais (TRR, TRB) e documentação estruturada em cada ciclo de projeto.',
          en: 'We follow ECSS standards, formal reviews (TRR, TRB), and structured documentation in every project cycle.',
        },
      },
      {
        title: { pt: 'Aprendizagem Prática', en: 'Hands-on Learning' },
        description: {
          pt: 'Estudantes passam da teoria à prática real — da soldadura e firmware até ao lançamento e recuperação de payloads.',
          en: 'Students move from theory to real hardware — from soldering and firmware to payload launch and recovery.',
        },
      },
      {
        title: { pt: 'Impacto Social & Científico', en: 'Social & Scientific Impact' },
        description: {
          pt: 'Combinamos investigação aeroespacial com ciência aberta, artigos internacionais e atividades para crianças e jovens.',
          en: 'We pair aerospace research with open science, international papers, and youth STEM outreach.',
        },
      },
      {
        title: { pt: 'Comunidade & Crescimento', en: 'Community & Growth' },
        description: {
          pt: 'Uma iniciativa sem fins lucrativos onde toda a receita é reinvestida em equipamento, formações e nos nossos membros.',
          en: 'A non-profit initiative where all revenue is reinvested into hardware, training, and our members.',
        },
      },
    ],
  },
  credibility: {
    eyebrow: { pt: 'Credibilidade', en: 'Credibility' },
    title: { pt: 'Testemunhos e Parceiros', en: 'Testimonials & Partners' },
    clientLabel: { pt: 'Cliente Industrial', en: 'Industry Client' },
    alumniLabel: { pt: 'Vozes de Alumni', en: 'Alumni Voices' },
    partnersLabel: { pt: 'Parceiros e Ecossistema', en: 'Partners & Ecosystem' },
  },
};

export const footerContent = {
  tagline: {
    pt: 'Júnior Iniciativa de Tecnologias do Espaço sediada no Departamento de Física da Universidade de Coimbra desde 2021.',
    en: 'Space Technologies Junior Initiative based at the Department of Physics, University of Coimbra since 2021.',
  },
  columns: {
    navigation: { pt: 'Institucional', en: 'About' },
    explore: { pt: 'Explorar', en: 'Explore' },
    contacts: { pt: 'Contactos', en: 'Contacts' },
  },
  generalEmailLabel: { pt: 'Geral', en: 'General' },
  commercialEmailLabel: { pt: 'Comercial', en: 'Commercial' },
  recruitmentEmailLabel: { pt: 'Recrutamento', en: 'Recruitment' },
  rights: {
    pt: 'Todos os direitos reservados.',
    en: 'All rights reserved.',
  },
};
