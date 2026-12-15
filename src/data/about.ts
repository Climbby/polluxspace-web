import type { DepartmentItem, DocumentItem, TimelineItem } from './types';

export const aboutContent = {
  eyebrow: { pt: 'A Nossa História', en: 'Our Story' },
  title: { pt: 'Construída por estudantes, desde 2021', en: 'Student-built since 2021' },
  intro: {
    pt: 'A Associação Pollux – Tecnologias Espaciais é uma Júnior Iniciativa sediada no Departamento de Física da Universidade de Coimbra. Reunimos estudantes de diferentes faculdades — Ciências e Tecnologia, Direito, Economia, Letras e Psicologia — unidos pela ambição de colocar projetos reais no espaço e preparar talentos para a indústria.',
    en: 'Associação Pollux – Tecnologias Espaciais is a Junior Initiative based at the Department of Physics, University of Coimbra. We bring together students across faculties — Science & Technology, Law, Economics, Arts, and Psychology — united by the ambition to fly real projects and prepare talent for the space industry.',
  },
  mission: {
    title: { pt: 'Missão', en: 'Mission' },
    text: {
      pt: 'Aproximar a indústria espacial dos estudantes, tornar-nos uma referência nacional e treinar os nossos membros em competências técnicas e de gestão através de projetos com valor científico e social.',
      en: 'Bridge the space industry and university students, become a national benchmark, and train members in real engineering and management skills through projects with scientific and social value.',
    },
  },
  vision: {
    title: { pt: 'Visão & Padrões', en: 'Vision & Standards' },
    text: {
      pt: 'Operar como uma organização ágil sem fins lucrativos guiada por normas europeias ECSS e ISO, reinvestindo toda a receita em tecnologia, formações e oportunidades para estudantes da UC.',
      en: 'Operate as an agile non-profit guided by European ECSS and ISO standards, reinvesting all revenue into hardware, training, and opportunities for UC students.',
    },
  },
  departmentsTitle: { pt: 'Estrutura & Departamentos', en: 'Structure & Departments' },
  departmentsSubtitle: {
    pt: 'Uma equipa multidisciplinar organizada para entregar projetos de ponta a ponta.',
    en: 'A multidisciplinary team structured to deliver projects end to end.',
  },
  documentsTitle: { pt: 'Documentos & Estatutos', en: 'Documents & Governance' },
  documentsSubtitle: {
    pt: 'Transparência institucional e políticas oficiais da Pollux Space.',
    en: 'Institutional transparency and official governance documents.',
  },
};

export const timelineData: TimelineItem[] = [
  {
    year: '2021',
    title: { pt: 'Fundação em Coimbra', en: 'Founded in Coimbra' },
    description: {
      pt: 'Criada por um grupo de estudantes da Universidade de Coimbra com o objetivo de dar passos reais no setor espacial durante o percurso académico.',
      en: 'Founded by a group of University of Coimbra students aiming to take real steps into the space sector while still studying.',
    },
  },
  {
    year: '2022',
    title: { pt: 'Pollux Launch & Thestias', en: 'Pollux Launch & Thestias' },
    description: {
      pt: 'A 19 de outubro celebrámos o lançamento oficial da Júnior Iniciativa. A 21 de dezembro lançámos o Thestias, o nosso primeiro balão estratosférico, a partir do Aeródromo Bissaya Barreto.',
      en: 'On October 19 we held our official Pollux Launch event. On December 21 we launched Thestias, our first stratospheric balloon, from Bissaya Barreto Airfield.',
    },
  },
  {
    year: '2023',
    title: { pt: 'IAC em Baku & Projeto PALT (EFACEC)', en: 'IAC Baku & PALT Project (EFACEC)' },
    description: {
      pt: 'Apresentámos o artigo científico do Thestias no Congresso Internacional de Astronáutica em Baku (Azerbaijão) e executámos o nosso primeiro projeto para cliente externo, o PALT com a EFACEC.',
      en: 'We presented the Thestias scientific paper at the International Astronautical Congress in Baku (Azerbaijan) and delivered our first external client project, PALT with EFACEC.',
    },
  },
  {
    year: '2024',
    title: { pt: 'Space Swift, GenSpace I & Lançamento do Geminus', en: 'Space Swift, GenSpace I & Geminus Launch' },
    description: {
      pt: 'Organizámos o Growth Bootcamp (JE Portugal), o 1.º hackathon espacial da UC (Space Swift), a edição inaugural do GenSpace (18–19 out) e lançámos o balão Geminus a 22 de outubro em Antanhol.',
      en: 'We hosted the JE Portugal Growth Bootcamp, UC’s first space hackathon (Space Swift), the inaugural GenSpace (Oct 18–19), and launched the Geminus balloon on October 22 in Antanhol.',
    },
  },
  {
    year: '2025–2026',
    title: { pt: 'GALAPAGOS, Mascote 2.0 & Nova Plataforma', en: 'GALAPAGOS, Mascote 2.0 & New Web Platform' },
    description: {
      pt: 'Foco no desenvolvimento ativo do balão GALAPAGOS (ESP32/FreeRTOS e sensores UV), do robô Mascote 2.0, de projetos de formação e do lançamento do novo website estático sem WordPress.',
      en: 'Active development of the GALAPAGOS balloon (ESP32/FreeRTOS and UV sensors), the Mascote 2.0 robot, hands-on training projects, and our new static website replacing WordPress.',
    },
  },
];

export const departmentsData: DepartmentItem[] = [
  {
    id: 'direcao',
    short: 'DIR',
    name: { pt: 'Direção / Presidência', en: 'Board / Presidency' },
    description: {
      pt: 'Coordenação estratégica, representação institucional da associação e alinhamento entre todos os departamentos.',
      en: 'Strategic coordination, institutional representation, and alignment across all departments.',
    },
    focus: {
      pt: ['Estratégia & parcerias', 'Representação legal', 'Governança'],
      en: ['Strategy & partnerships', 'Legal representation', 'Governance'],
    },
  },
  {
    id: 'projetos',
    short: 'PRO',
    name: { pt: 'Projetos (Software & Eletrónica)', en: 'Projects (Software & Electronics)' },
    description: {
      pt: 'Núcleo técnico responsável por balões estratosféricos, firmware ESP32, comunicações LoRa, robótica, mecânica e integração de payloads.',
      en: 'Technical core driving stratospheric balloons, ESP32 firmware, LoRa comms, robotics, mechanics, and payload integration.',
    },
    focus: {
      pt: ['Firmware & software', 'PCBs & rádio LoRa', 'CAD & ensaios'],
      en: ['Firmware & software', 'PCBs & LoRa radio', 'CAD & testing'],
    },
  },
  {
    id: 'com-mkt',
    short: 'MKT',
    name: { pt: 'Comunicação e Marketing', en: 'Communication & Marketing' },
    description: {
      pt: 'Gestão da marca Pollux Space, redes sociais, newsletters semestrais, divulgação de eventos como o GenSpace e conteúdos do website.',
      en: 'Brand stewardship, social media, semester newsletters, GenSpace promotion, and website content updates.',
    },
    focus: {
      pt: ['Design & marca', 'Redes sociais', 'Eventos & imprensa'],
      en: ['Design & brand', 'Social media', 'Events & press'],
    },
  },
  {
    id: 'rh',
    short: 'RH',
    name: { pt: 'Recursos Humanos', en: 'Human Resources' },
    description: {
      pt: 'Recrutamento de estudantes da UC, integração de trainees, acompanhamento de bem-estar e coordenação de formações.',
      en: 'UC student recruitment, trainee onboarding, member well-being, and training coordination.',
    },
    focus: {
      pt: ['Recrutamento', 'Onboarding', 'Formações & cultura'],
      en: ['Recruitment', 'Onboarding', 'Training & culture'],
    },
  },
  {
    id: 'qualidade-ai',
    short: 'QUA',
    name: { pt: 'Qualidade & Melhoria Contínua', en: 'Quality & Continuous Improvement' },
    description: {
      pt: 'Garantia de conformidade com normas ECSS e ISO, revisão documental, apoio à gestão de projetos e iniciativas de inovação interna e IA.',
      en: 'ECSS and ISO compliance, documentation reviews, project governance support, and internal innovation/AI workflows.',
    },
    focus: {
      pt: ['Normas ECSS / ISO', 'Revisões TRR / TRB', 'Qualidade & processos'],
      en: ['ECSS / ISO standards', 'TRR / TRB reviews', 'Quality & processes'],
    },
  },
];

export const documentsData: DocumentItem[] = [
  {
    id: 'estatutos',
    title: { pt: 'Estatutos da Associação', en: 'Association Statutes' },
    category: { pt: 'Governança', en: 'Governance' },
    description: {
      pt: 'Documento fundacional oficial da Associação Pollux – Tecnologias Espaciais.',
      en: 'Official founding statutes of Associação Pollux – Tecnologias Espaciais.',
    },
    href: '/docs/Estatutos.pdf',
    updated: '2025-03',
  },
  {
    id: 'new-statutes-draft',
    title: { pt: 'Revisão de Estatutos (v0.1)', en: 'Statutes Update Draft (v0.1)' },
    category: { pt: 'Governança', en: 'Governance' },
    description: {
      pt: 'Proposta de atualização estatutária publicada em junho de 2025.',
      en: 'Updated statutes draft published in June 2025.',
    },
    href: '/docs/2025_NEW-STATUS_V0.1.pdf',
    updated: '2025-06',
  },
  {
    id: 'regulamento',
    title: { pt: 'Regulamento Interno (v3.0)', en: 'Internal Regulations (v3.0)' },
    category: { pt: 'Operações', en: 'Operations' },
    description: {
      pt: 'Normas de funcionamento interno, direitos e deveres de membros e órgãos sociais.',
      en: 'Internal rules, member rights and duties, and governing-body procedures.',
    },
    href: '/docs/2024_POLLUX_REGULAMENTO-INTERNO_V3-0.pdf',
    updated: '2025-03',
  },
  {
    id: 'quality-policy',
    title: { pt: 'Política de Qualidade', en: 'Quality Policy' },
    category: { pt: 'Qualidade', en: 'Quality' },
    description: {
      pt: 'Compromisso de qualidade, rigor documental e melhoria contínua da Pollux Space.',
      en: 'Pollux Space’s commitment to quality, documentation rigor, and continuous improvement.',
    },
    href: '/docs/2023-Quality-Policy.pdf',
    updated: '2023',
  },
];
