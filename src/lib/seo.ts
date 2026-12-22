import { aboutContent } from '../data/about';
import { genspaceContent } from '../data/genspace';
import { projectsData } from '../data/projects';
import { recruitmentContent } from '../data/recruitment';
import { servicesPageContent } from '../data/services';
import { siteMeta } from '../data/site';
import type { Lang, Localized } from '../data/types';
import { withSlash } from './routes';

/** Address the site is published at. Set SITE_URL when building for another domain. */
export const SITE_URL = __SITE_URL__;

interface PageSeo {
  title: Localized;
  description: Localized;
}

const BRAND = siteMeta.brand;

const home: PageSeo = {
  title: {
    pt: `${BRAND} — Tecnologias do Espaço na Universidade de Coimbra`,
    en: `${BRAND} — Space Technologies at the University of Coimbra`,
  },
  description: {
    pt: 'A Pollux Space é a Júnior Iniciativa de Tecnologias do Espaço da Universidade de Coimbra: balões estratosféricos, eletrónica de voo, serviços de engenharia e formação.',
    en: 'Pollux Space is the Space Technologies Junior Initiative of the University of Coimbra: stratospheric balloons, flight electronics, engineering services and training.',
  },
};

const pages: Record<string, PageSeo> = {
  '/': home,
  '/historia': { title: { pt: 'A Nossa História', en: 'Our History' }, description: aboutContent.intro },
  '/equipa': {
    title: { pt: 'A Nossa Equipa', en: 'Our Team' },
    description: {
      pt: 'Os cinco departamentos da Pollux Space e como trabalham os estudantes de várias faculdades da Universidade de Coimbra em projetos espaciais reais.',
      en: 'The five departments of Pollux Space, and how students from across the University of Coimbra work on real space projects.',
    },
  },
  '/documentos': {
    title: { pt: 'Documentos e Newsletters', en: 'Documents and Newsletters' },
    description: {
      pt: 'Estatutos, regulamento interno, política de qualidade e newsletters semestrais da Pollux Space, em PDF.',
      en: 'Statutes, internal regulations, quality policy and semester newsletters of Pollux Space, in PDF.',
    },
  },
  '/projetos': {
    title: { pt: 'Projetos', en: 'Projects' },
    description: {
      pt: 'Balões estratosféricos, robótica, comunicações LoRa e missões com laboratórios e indústria: todos os projetos da Pollux Space.',
      en: 'Stratospheric balloons, robotics, LoRa communications and missions with labs and industry: every Pollux Space project.',
    },
  },
  '/servicos': { title: { pt: 'Serviços para Empresas', en: 'Services for Companies' }, description: servicesPageContent.description },
  '/genspace': { title: { pt: 'GenSpace', en: 'GenSpace' }, description: genspaceContent.intro },
  '/acao-social': {
    title: { pt: 'Ação Social e Imprensa', en: 'Social Action and Press' },
    description: {
      pt: 'Oficinas de ciência para crianças e jovens, colaboração com instituições sociais e a Pollux Space na comunicação social.',
      en: 'Science workshops for children and young people, work with social institutions, and Pollux Space in the press.',
    },
  },
  '/recrutamento': { title: { pt: 'Recrutamento', en: 'Recruitment' }, description: recruitmentContent.intro },
  '/contactos': {
    title: { pt: 'Contactos', en: 'Contacts' },
    description: {
      pt: 'Fala com a Pollux Space: questões gerais, pedidos comerciais e parcerias. Departamento de Física da Universidade de Coimbra.',
      en: 'Contact Pollux Space: general questions, business requests and partnerships. Department of Physics, University of Coimbra.',
    },
  },
};

for (const project of projectsData) {
  pages[`/projetos/${project.id}`] = {
    title: {
      pt: `${project.name} · ${project.domain.pt}`,
      en: `${project.name} · ${project.domain.en}`,
    },
    description: project.summary,
  };
}

/** Every page that gets its own HTML file and a line in the sitemap. */
export const routes = Object.keys(pages);

/** Search results cut descriptions at about 160 characters, so cut at a word before that. */
function shorten(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–—-]+$/, '')}…`;
}

export function seoFor(pathname: string, lang: Lang) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = pages[path];
  if (!page) {
    return {
      title: `${lang === 'pt' ? 'Página não encontrada' : 'Page not found'} | ${BRAND}`,
      description: home.description[lang],
      url: null,
    };
  }
  return {
    title: path === '/' ? page.title[lang] : `${page.title[lang]} | ${BRAND}`,
    description: shorten(page.description[lang]),
    url: `${SITE_URL}${withSlash(path)}`,
  };
}

/** Facts about the association for search engines, all from src/data/site.ts. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteMeta.brand,
    legalName: siteMeta.legalName,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/icon-512.png`,
    description: home.description.pt,
    foundingDate: String(siteMeta.founded),
    email: siteMeta.emails.general,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Departamento de Física, Rua Larga',
      postalCode: '3004-516',
      addressLocality: 'Coimbra',
      addressCountry: 'PT',
    },
    sameAs: Object.values(siteMeta.socials),
  };
}
