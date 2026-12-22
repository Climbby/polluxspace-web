import type { PartnerItem, TestimonialItem } from './types';

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'efacec',
    type: 'client',
    org: 'EFACEC',
    author: 'EFACEC',
    role: { pt: 'Projeto PALT · Missão HERA', en: 'PALT Project · HERA Mission' },
    quote: {
      pt: 'A experiência foi positiva e superou as expectativas iniciais. Acredito que os estudantes envolvidos demonstraram entusiasmo pelo projeto e dedicaram energia e atenção através de comentários, ideias, feedback e ações. Parabéns à equipa!',
      en: 'The experience was positive and exceeded the initial expectations. I believe the students involved showed enthusiasm for the project and dedicated energy and attention through comments, ideas, feedback, and actions. Congratulations to the team!',
    },
  },
  {
    id: 'pedro-lima',
    type: 'alumni',
    org: 'Pollux Space',
    author: 'Pedro Lima',
    role: { pt: 'Alumni · Ex-Diretor de Projetos', en: 'Alumni · Former Projects Director' },
    quote: {
      pt: 'O nosso departamento é um espaço onde quem quer fazer e aprender mais pode realmente crescer. Levamos projetos desde a conceção até à concretização em ciclos rápidos, seguindo requisitos, investigando soluções, testando e resolvendo problemas reais. Do ponto de vista de alguém que já trabalha na área, é uma experiência de valor incalculável.',
      en: 'Our department is a space where anyone eager to build and learn more can truly grow. We take projects from concept to completion in fast cycles — following requirements, investigating solutions, testing, and solving real problems. From someone already working in the field, it is an invaluable experience.',
    },
  },
];

export const partnersData: PartnerItem[] = [
  {
    id: 'fctuc',
    name: 'FCTUC',
    role: { pt: 'Apoio Institucional · UC', en: 'Institutional Support · UC' },
    logo: 'assets/partner-fctuc.webp',
    url: 'https://www.uc.pt/fctuc/',
  },
  {
    id: 'jepa',
    name: 'JE Portugal',
    role: { pt: 'Movimento Júnior Português', en: 'Portuguese Junior Movement' },
    logo: 'assets/partner-jepa.webp',
    url: 'https://jeportugal.pt/',
  },
  {
    id: 'ipdj',
    name: 'IPDJ',
    role: { pt: 'Juventude & Iniciativa', en: 'Youth & Initiative' },
    logo: 'assets/partner-ipdj.webp',
    url: 'https://ipdj.gov.pt/',
  },
  {
    id: 'lip',
    name: 'LIP',
    role: { pt: 'Parceiro Científico · Geminus & ANTAEUS', en: 'Research Partner · Geminus & ANTAEUS' },
    url: 'https://www.lip.pt/',
  },
  {
    id: 'efacec',
    name: 'EFACEC',
    role: { pt: 'Cliente Industrial · PALT / HERA', en: 'Industry Client · PALT / HERA' },
    url: 'https://www.efacec.com/pt/',
  },
  {
    id: 'magma',
    name: 'Magma Studio',
    role: { pt: 'Parceiro de Formação', en: 'Training Partner' },
    url: 'https://magmastudio.pt/',
  },
  {
    id: 'mixtronica',
    name: 'Mixtrónica',
    role: { pt: 'Apoio Eletrónica', en: 'Electronics Partner' },
    url: 'https://mixtronica.com/',
  },
  {
    id: 'vitor-baia',
    name: 'Fundação Vítor Baía',
    role: { pt: 'Ação Social', en: 'Social Outreach' },
    url: 'https://www.fundacaovitorbaia.com/',
  },
];
