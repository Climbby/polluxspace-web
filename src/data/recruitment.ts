import type { FaqItem } from './types';

export const recruitmentLinks = {
  joinForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSeFVNCnZ9LyiWDogSbmC7rqDiseTjiH9BON0cl-Q-RiRpC-cA/viewform?usp=preview',
  spontaneousForm:
    'https://docs.google.com/forms/d/1p1G0V1pbuFOJcZESLm5xKWD-u6rKuXLtFxQvh_nX4O8/viewform',
};

export const recruitmentContent = {
  eyebrow: { pt: 'Recrutamento', en: 'Recruitment' },
  title: { pt: 'Junta-te à Pollux Space', en: 'Join Pollux Space' },
  subtitle: {
    pt: '...e desfruta da viagem! Trabalha em projetos reais do setor espacial enquanto estudas na Universidade de Coimbra.',
    en: '...and enjoy the ride! Work on real space-sector projects while studying at the University of Coimbra.',
  },
  intro: {
    pt: 'Procuramos estudantes com curiosidade, iniciativa e vontade de aprender — independentemente da faculdade ou da experiência prévia. Todas as áreas são bem-vindas.',
    en: 'We look for curious, motivated students eager to learn — regardless of faculty or prior experience. All academic backgrounds are welcome.',
  },
  primaryFormCta: { pt: 'Junta-te a nós!', en: 'Join us!' },
  spontaneousFormCta: { pt: 'Recrutamento Espontâneo', en: 'Spontaneous Application' },
  ctaTitle: { pt: 'Pronto para enviar candidatura?', en: 'Ready to apply?' },
  ctaDescription: {
    pt: 'Preenche um dos formulários oficiais da Pollux Space ou envia um email direto para Recursos Humanos com o teu curso, ano e o departamento que mais te interessa.',
    en: 'Fill out one of Pollux Space’s official application forms or send a direct email to Human Resources with your degree, year, and preferred department.',
  },
  ctaButton: { pt: 'Enviar email para RH', en: 'Email HR directly' },
  trainingsTitle: { pt: 'Formação & Atividades para Trainees', en: 'Training & Trainee Activities' },
  trainings: [
    {
      title: { pt: 'Magma Studio / Escola das Carreiras', en: 'Magma Studio / Careers School' },
      description: {
        pt: 'Workshops práticos para trainees sobre entrevistas técnicas, otimização de CV e perfil de LinkedIn.',
        en: 'Practical trainee workshops on technical interviews, CV crafting, and LinkedIn positioning.',
      },
    },
    {
      title: { pt: 'CAD & Impressão 3D', en: 'CAD & 3D Printing' },
      description: {
        pt: 'Formações internas dedicadas a desenho mecânico, prototipagem rápida e preparação de peças para payloads reais.',
        en: 'Internal training sessions covering mechanical design, rapid prototyping, and flight-ready parts.',
      },
    },
    {
      title: { pt: 'Lançamentos & Projetos Reais', en: 'Launches & Real Projects' },
      description: {
        pt: 'Participação em testes de bancada, integração de eletrónica/software, apresentação de projetos trainee e campanhas de voo.',
        en: 'Hands-on bench testing, electronics/software integration, trainee project showcases, and launch campaigns.',
      },
    },
  ],
  faqTitle: { pt: 'Perguntas Frequentes', en: 'Frequently Asked Questions' },
};

export const recruitmentFaq: FaqItem[] = [
  {
    q: {
      pt: 'Não sou estudante da Universidade de Coimbra. Posso candidatar-me?',
      en: 'I am not a student at the University of Coimbra. Can I apply?',
    },
    a: {
      pt: 'Infelizmente não. Um dos requisitos para integrar a nossa Júnior Iniciativa é ser estudante da Universidade de Coimbra.',
      en: 'Unfortunately, no. A requirement to join our Junior Initiative is being enrolled as a student at the University of Coimbra.',
    },
  },
  {
    q: {
      pt: 'Serei penalizado por não ter experiência profissional ou extracurricular?',
      en: 'Will I be penalized for lacking professional or extracurricular experience?',
    },
    a: {
      pt: 'De forma alguma. Valorizamos motivação, espírito de equipa e vontade de aprender connosco.',
      en: 'Not at all. We value ambition, teamwork, and the motivation to grow with us.',
    },
  },
  {
    q: {
      pt: 'Quanto tempo exige a Pollux? Há horário fixo?',
      en: 'How much time does Pollux require? Is there a fixed schedule?',
    },
    a: {
      pt: 'Não temos horário fixo. A dedicação varia consoante o departamento e a fase de cada projeto, conciliando com as aulas.',
      en: 'We do not have a fixed schedule. Time invested varies by department and project phase, designed to fit alongside your classes.',
    },
  },
  {
    q: {
      pt: 'Existe compensação monetária?',
      en: 'Is there monetary compensation?',
    },
    a: {
      pt: 'Não. Toda a receita gerada é reinvestida na melhoria contínua da iniciativa, em material técnico e na formação dos membros.',
      en: 'No. All revenue generated is reinvested into hardware, continuous improvement, and member training.',
    },
  },
  {
    q: {
      pt: 'A média escolar influencia a entrada?',
      en: 'Does my GPA affect entry into Pollux?',
    },
    a: {
      pt: 'Não. O essencial é a capacidade de aplicar conhecimento, raciocínio lógico e colaboração em equipa.',
      en: 'No. What matters most is applying knowledge, logical reasoning, and collaborating effectively.',
    },
  },
];
