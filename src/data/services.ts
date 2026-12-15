import type { ServiceItem } from './types';

export const servicesPageContent = {
  eyebrow: { pt: 'Serviços para Empresas', en: 'Services for Companies' },
  title: { pt: 'Nós lançamos as tuas ideias', en: 'We launch your ideas' },
  description: {
    pt: 'A Pollux combina rigor académico, normas ECSS e execução rápida para apoiar empresas e laboratórios em testes estratosféricos, eletrónica, telemetria e engenharia aplicada.',
    en: 'Pollux combines academic rigor, ECSS standards, and fast execution to support companies and labs with stratospheric testing, electronics, telemetry, and applied engineering.',
  },
  ctaTitle: {
    pt: 'Tens um desafio técnico ou queres testar uma carga útil?',
    en: 'Have a technical challenge or want to fly a payload?',
  },
  ctaDescription: {
    pt: 'Fala diretamente com a nossa equipa comercial. Respondemos com proposta técnica ajustada ao teu calendário e orçamento.',
    en: 'Talk directly with our commercial team. We will prepare a technical proposal tailored to your timeline and budget.',
  },
  ctaButton: { pt: 'Questões Comerciais', en: 'Business Inquiries' },
  workflowTitle: { pt: 'Como trabalhamos', en: 'How we work' },
  workflowSteps: [
    {
      step: '01',
      title: { pt: 'Requisitos & Âmbito', en: 'Requirements & Scope' },
      description: {
        pt: 'Alinhamento técnico, restrições ambientais e critérios de sucesso segundo boas práticas ECSS.',
        en: 'Technical alignment, environmental constraints, and success criteria following ECSS practices.',
      },
    },
    {
      step: '02',
      title: { pt: 'Desenho & Revisão', en: 'Design & Review' },
      description: {
        pt: 'Desenvolvimento iterativo com acompanhamento de docentes e revisões formais (TRR / TRB) quando aplicável.',
        en: 'Iterative design backed by faculty advisors and formal reviews (TRR / TRB) when applicable.',
      },
    },
    {
      step: '03',
      title: { pt: 'Ensaios & Entrega', en: 'Testing & Delivery' },
      description: {
        pt: 'Integração, validação em bancada ou em voo real e relatório técnico final documentado.',
        en: 'Integration, bench or flight validation, and a fully documented final technical report.',
      },
    },
  ],
};

export const servicesData: ServiceItem[] = [
  {
    id: 'high-altitude-testing',
    icon: 'balloon',
    title: { pt: 'Testes em Alta Altitude', en: 'High Altitude Testing' },
    summary: {
      pt: 'Desde o conceito e integração da carga útil até ao lançamento e recuperação em balões estratosféricos para validar sistemas em condições extremas.',
      en: 'From concept and payload integration to launch and recovery on stratospheric balloons to validate hardware under extreme conditions.',
    },
    deliverables: {
      pt: [
        'Concetualização e adaptação mecânica da gôndola',
        'Integração elétrica e validação pré-voo',
        'Operação de lançamento, seguimento e recuperação',
      ],
      en: [
        'Gondola conceptualization and mechanical integration',
        'Electrical integration and pre-flight validation',
        'Launch operations, tracking, and recovery',
      ],
    },
  },
  {
    id: 'comm-telemetry',
    icon: 'radio',
    title: { pt: 'Comunicação e Telemetria', en: 'Communication & Telemetry' },
    summary: {
      pt: 'Do design de PCB ao software de baixo nível, desenvolvemos ligações funcionais de comunicação e telemetria à medida dos requisitos do cliente.',
      en: 'From PCB design to low-level firmware, we engineer functional communication and telemetry links tailored to client specifications.',
    },
    deliverables: {
      pt: [
        'Desenho e soldadura de PCBs dedicadas',
        'Firmware embarcado (ESP32 / C++ / FreeRTOS)',
        'Ligações rádio LoRa e estações de solo',
      ],
      en: [
        'Custom PCB design and assembly',
        'Embedded firmware (ESP32 / C++ / FreeRTOS)',
        'LoRa radio links and ground stations',
      ],
    },
  },
  {
    id: 'data-analysis',
    icon: 'chart',
    title: { pt: 'Análise de Dados', en: 'Data Analysis' },
    summary: {
      pt: 'Recolha, organização, processamento e análise científica de séries de dados de sensores e missões de ensaio.',
      en: 'Collection, structuring, processing, and scientific analysis of sensor telemetry and test-campaign datasets.',
    },
    deliverables: {
      pt: [
        'Limpeza e estruturação de logs de voo',
        'Modelação e visualização (Python / MATLAB)',
        'Relatórios técnicos reproduzíveis',
      ],
      en: [
        'Flight-log cleaning and structuring',
        'Modeling and visualization (Python / MATLAB)',
        'Reproducible technical reporting',
      ],
    },
  },
  {
    id: 'general-engineering',
    icon: 'wrench',
    title: { pt: 'Serviços de Engenharia Gerais', en: 'General Engineering Services' },
    summary: {
      pt: 'Com apoio de docentes da UC e da nossa rede de alumni, investigamos, desenhamos e validamos soluções rápidas mesmo fora dos serviços nucleares.',
      en: 'Supported by UC faculty advisors and our growing alumni network, we research, design, and validate rapid solutions beyond our core offerings.',
    },
    deliverables: {
      pt: [
        'Estudos técnicos e viabilidade',
        'Prototipagem rápida e CAD / impressão 3D',
        'Ensaios experimentais e documentação ECSS',
      ],
      en: [
        'Technical feasibility studies',
        'Rapid prototyping and CAD / 3D printing',
        'Experimental testing and ECSS documentation',
      ],
    },
  },
];
