import type { ProjectItem } from './types';

export const projectsData: ProjectItem[] = [
  // === CURRENT / ACTIVE PROJECTS ===
  {
    id: 'galapagos',
    image: 'assets/photos/hero-stratosphere.png',
    name: 'GALAPAGOS',
    status: 'active',
    scope: 'internal',
    featured: true,
    year: '2025–2026',
    domain: { pt: 'Balão Estratosférico & Firmware', en: 'Stratospheric Balloon & Firmware' },
    tagline: {
      pt: 'Nova geração de payload estratosférica com firmware ESP32/FreeRTOS e sensores UV e de luz.',
      en: 'Next-generation stratospheric payload with ESP32/FreeRTOS firmware and UV/light sensors.',
    },
    summary: {
      pt: 'O GALAPAGOS evolui a arquitetura de voo dos balões anteriores da Pollux Space. Inclui firmware modular em ESP32 com FreeRTOS, estação de solo Wemos, interface de recuperação web em Python/HTML e integração de novos sensores ambientais de luz e radiação UV com sistema antigelo.',
      en: 'GALAPAGOS evolves the flight architecture of Pollux Space’s previous balloons. It features modular ESP32/FreeRTOS firmware, a Wemos ground station, a Python/HTML recovery interface, and new light and UV radiation sensors with anti-icing protection.',
    },
    technicalDetails: {
      pt: [
        'Firmware ESP32 em PlatformIO/C++ com FreeRTOS (Dispatcher, LSM6DS IMU, NEOM9N GPS, RFM95 LoRa, logging em cartão SSD).',
        'Estação de solo (Wemos) e interface de recuperação Python + HTML com mapa de localização em tempo real e vista IMU.',
        'Hardware em desenvolvimento ativo: nova eletrónica soldada, suporte impresso em 3D para ground plane da PCB e sensores UV/luz.',
      ],
      en: [
        'ESP32 firmware in PlatformIO/C++ using FreeRTOS (Dispatcher, LSM6DS IMU, NEOM9N GPS, RFM95 LoRa, SSD logging).',
        'Ground station (Wemos) and Python + HTML recovery interface with live tracking map and IMU telemetry view.',
        'Active hardware phase: soldered flight electronics, 3D-printed PCB ground-plane mount, and UV/light sensor integration.',
      ],
    },
    stack: ['ESP32', 'C++ / PlatformIO', 'FreeRTOS', 'LoRa RFM95', 'Python'],
    standards: 'ECSS',
    milestone: {
      pt: 'Otimização de estabilidade ESP32/FreeRTOS e integração de sensores UV/luz (maio 2026)',
      en: 'ESP32/FreeRTOS stability optimization and UV/light sensor integration (May 2026)',
    },
  },
  {
    id: 'mascote-2',
    image: 'assets/photos/robotics-mascot.png',
    name: 'Mascote 2.0',
    status: 'active',
    scope: 'internal',
    featured: true,
    year: '2026',
    domain: { pt: 'Robótica & Visão Computacional', en: 'Robotics & Computer Vision' },
    tagline: {
      pt: 'Plataforma robótica interativa com interface TUI, simulação ROS e visão computacional em tempo real.',
      en: 'Interactive robotics platform with a TUI controller, ROS simulation, and real-time computer vision.',
    },
    summary: {
      pt: 'O Mascote 2.0 combina software e eletrónica para dar vida a um robô mascote da Pollux Space. A interface de terminal (Textual) integra modos de controlo manual, automático, joystick, desenho e LLM, em paralelo com pipelines OpenCV/MediaPipe para deteção de rostos, mãos, pose e objetos.',
      en: 'Mascote 2.0 brings together software and electronics to power Pollux Space’s mascot robot. A Textual terminal UI integrates manual, automatic, joystick, drawing, and LLM modes alongside OpenCV/MediaPipe pipelines for face, hand, pose, and object detection.',
    },
    technicalDetails: {
      pt: [
        'Interface TUI em Python (Textual) com 6 modos de operação: Manual, Automatic, Joystick, Drawing, LLM e Help.',
        'Visão computacional com OpenCV e MediaPipe (deteção de faces, mãos, pose corporal e garrafas/objetos) e conector ROS simulado.',
        'Subsistema de eletrónica: motores NEMA 23 em malha fechada, Raspberry Pi CM4 IO board, visão estéreo e cinemática inversa.',
      ],
      en: [
        'Python TUI (Textual) featuring 6 operation modes: Manual, Automatic, Joystick, Drawing, LLM, and Help.',
        'Computer vision powered by OpenCV and MediaPipe (face, hands, pose, and bottle/object detection) with a simulated ROS bridge.',
        'Electronics track: closed-loop NEMA 23 steppers, Raspberry Pi CM4 IO board, stereo vision, and inverse kinematics.',
      ],
    },
    stack: ['Python 3.10+', 'Textual', 'OpenCV', 'MediaPipe', 'ROS / CM4'],
    milestone: {
      pt: 'Integração entre TUI e visão computacional + eletrónica de movimento em curso (2026)',
      en: 'TUI and computer vision integration plus motion electronics underway (2026)',
    },
  },
  {
    id: 'eggtoss',
    image: 'assets/photos/genspace-outreach.png',
    name: 'EGGTOSS',
    status: 'active',
    scope: 'internal',
    year: '2026',
    domain: { pt: 'Projeto Interno · Formação Prática', en: 'Internal Project · Hands-on Training' },
    tagline: {
      pt: 'Desafio prático de engenharia estrutural e proteção de carga útil para treino de equipas.',
      en: 'Practical structural engineering and payload protection challenge for team onboarding.',
    },
    summary: {
      pt: 'Projeto ativo do Departamento de Projetos focado na conceção, prototipagem e validação de estruturas de absorção de impacto. Funciona como laboratório prático para trainees e novos membros aplicarem engenharia de requisitos e testes rápidos.',
      en: 'Active Department of Projects initiative focused on designing, prototyping, and validating impact-absorption structures. Serves as a hands-on lab for trainees and new members to practice requirements engineering and rapid testing.',
    },
    technicalDetails: {
      pt: [
        'Definição de requisitos de massa, volume e sobrevivência ao impacto.',
        'Prototipagem rápida e ensaios experimentais iterativos em equipa.',
      ],
      en: [
        'Definition of mass, volume, and impact-survival requirements.',
        'Rapid prototyping and iterative experimental testing in small teams.',
      ],
    },
    stack: ['CAD', 'Prototipagem', 'Ensaios Estruturais'],
  },
  {
    id: 'microaltitude',
    image: 'assets/photos/hero-stratosphere.png',
    name: 'MICROALTITUDE',
    status: 'active',
    scope: 'internal',
    year: '2026',
    domain: { pt: 'Sistemas Embebidos & Sensores', en: 'Embedded Systems & Sensors' },
    tagline: {
      pt: 'Plataforma compacta de medição e validação de sensores de altitude e telemetria.',
      en: 'Compact platform for validating altitude sensors and telemetry chains.',
    },
    summary: {
      pt: 'Iniciativa interna orientada para o estudo, calibração e validação em pequena escala de sensores barométricos e módulos de aquisição de dados em ambientes de baixa altitude.',
      en: 'Internal initiative aimed at studying, calibrating, and validating barometric sensors and data-acquisition modules at small scale in low-altitude environments.',
    },
    technicalDetails: {
      pt: [
        'Avaliação de precisão e ruído em sensores de pressão e altitude.',
        'Preparação de blocos reutilizáveis para futuras missões estratosféricas.',
      ],
      en: [
        'Accuracy and noise evaluation for pressure and altitude sensors.',
        'Reusable building blocks prepared for future stratospheric missions.',
      ],
    },
    stack: ['Eletrónica', 'Sensores', 'Aquisição de Dados'],
  },
  {
    id: 'rxlora',
    image: 'assets/photos/ground-station.png',
    name: 'RXLORA',
    status: 'active',
    scope: 'internal',
    year: '2026',
    domain: { pt: 'Comunicações & Rádio', en: 'Communications & Radio' },
    tagline: {
      pt: 'Recetor dedicado de telemetria LoRa para apoio às operações de recuperação em voo.',
      en: 'Dedicated LoRa telemetry receiver supporting flight recovery operations.',
    },
    summary: {
      pt: 'Projeto ativo da equipa de Eletrónica centrado na melhoria da receção e fiabilidade de ligações de rádio LoRa entre payloads estratosféricas e estações de solo.',
      en: 'Active Electronics team project focused on improving reception sensitivity and reliability of LoRa radio links between stratospheric payloads and ground stations.',
    },
    technicalDetails: {
      pt: [
        'Otimização de cadeia de receção RF e antenas para ligações de longo alcance.',
        'Compatibilidade com a arquitetura de telemetria usada no GALAPAGOS e balões futuros.',
      ],
      en: [
        'RF receiver chain and antenna optimization for long-range links.',
        'Compatible with the telemetry architecture used on GALAPAGOS and future balloons.',
      ],
    },
    stack: ['LoRa', 'RF', 'Eletrónica', 'PCB'],
  },
  {
    id: 'ucccb',
    image: 'assets/photos/genspace-outreach.png',
    name: 'UCCCB',
    status: 'active',
    scope: 'internal',
    year: '2026',
    domain: { pt: 'Engenharia Espacial · UC', en: 'Space Engineering · UC' },
    tagline: {
      pt: 'Iniciativa interna em desenvolvimento ativo no Departamento de Projetos da Pollux Space.',
      en: 'Internal initiative currently under active development in Pollux Space’s Department of Projects.',
    },
    summary: {
      pt: 'Projeto interno gerido pelo Departamento de Projetos em Coimbra, integrado no portefólio técnico de 2026 para consolidação de competências de hardware, gestão e documentação.',
      en: 'Internal project managed by the Department of Projects in Coimbra as part of the 2026 technical portfolio to consolidate hardware, management, and documentation skills.',
    },
    technicalDetails: {
      pt: [
        'Enquadrado nas práticas de documentação e acompanhamento interno do Departamento de Projetos.',
        'Articulação multidisciplinar entre membros de software, eletrónica e gestão.',
      ],
      en: [
        'Structured within the Department of Projects’ internal documentation and tracking practices.',
        'Cross-disciplinary collaboration across software, electronics, and project management.',
      ],
    },
    stack: ['Engenharia de Sistemas', 'Documentação'],
  },
  {
    id: 'cassiopeia',
    image: 'assets/photos/hero-stratosphere.png',
    name: 'CASSIOPEIA',
    status: 'paused',
    scope: 'internal',
    year: '2025',
    domain: { pt: 'Balão Estratosférico (#3)', en: 'Stratospheric Balloon (#3)' },
    tagline: {
      pt: 'Terceiro balão estratosférico da Pollux Space — documentação técnica e código base partilhado com o GALAPAGOS.',
      en: 'Pollux Space’s third stratospheric balloon — technical baseline and codebase shared with GALAPAGOS.',
    },
    summary: {
      pt: 'Concebido como o terceiro balão estratosférico da associação, o CASSIOPEIA consolidou o pacote Python CAMO, scripts de recolha de dados dos voos GM01–GM03/CM01, BOM, Gantt, orçamento energético e o firmware PlatformIO que serviu de base direta ao GALAPAGOS. Encontra-se atualmente em pausa.',
      en: 'Conceived as the association’s third stratospheric balloon, CASSIOPEIA consolidated the CAMO Python package, flight data collection scripts (GM01–GM03/CM01), BOM, Gantt, power budget, and the PlatformIO firmware that directly seeded GALAPAGOS. Currently paused.',
    },
    technicalDetails: {
      pt: [
        'Pacote Python camo/ (sensor_server, lora_client, drivers pyLoraRFM9x) e sketches Arduino de gateway.',
        'Firmware PlatformIO final (cass-cpp-final) reutilizado como ponto de partida do GALAPAGOS.',
        'Registos completos de projeto: BOM, power budget, requisitos e baseline de voo.',
      ],
      en: [
        'Python camo/ package (sensor_server, lora_client, pyLoraRFM9x drivers) and Arduino gateway sketches.',
        'Final PlatformIO firmware (cass-cpp-final) reused as the starting point for GALAPAGOS.',
        'Complete project records: BOM, power budget, requirements, and flight baseline.',
      ],
    },
    stack: ['Python', 'C++ / PlatformIO', 'LoRa', 'CAMO'],
    standards: 'ECSS',
  },

  // === FINISHED / FLAGSHIP PROJECTS ===
  {
    id: 'geminus',
    image: 'assets/photos/hero-stratosphere.png',
    name: 'Geminus',
    status: 'finished',
    scope: 'internal',
    featured: true,
    year: '2024',
    partner: 'LIP (UC)',
    domain: { pt: 'Balão Estratosférico Comercial', en: 'Commercial Stratospheric Balloon' },
    tagline: {
      pt: 'Segundo balão estratosférico da Pollux Space, lançado a 22 de outubro de 2024 em Antanhol.',
      en: 'Pollux Space’s second stratospheric balloon, launched on October 22, 2024 in Antanhol.',
    },
    summary: {
      pt: 'O Geminus nasceu da ambição de transformar a experiência do Thestias numa plataforma comercial de testes em alta altitude (recriando a plataforma Alpheus). Em estreita colaboração com o LIP (Laboratório de Instrumentação e Física Experimental de Partículas da UC), testou uma unidade em condições estratosféricas de baixa pressão e temperatura, com lançamento a 22/10/2024 no Aeródromo Municipal de Antanhol.',
      en: 'Geminus grew out of the ambition to turn Thestias into a commercial high-altitude testing platform (rebuilding the Alpheus platform). In close collaboration with LIP (UC), it tested a partner payload under stratospheric low-pressure and low-temperature conditions, launching on October 22, 2024 from Antanhol Municipal Airfield.',
    },
    technicalDetails: {
      pt: [
        'Estrutura modular dividida em três subequipas: balão/voo, gôndola/eletrónica e integração de payloads.',
        'Testes em condições reais da estratosfera em colaboração direta com o LIP.',
        'Cobertura mediática no Diário As Beiras e entrevista em direto à tvAAC.',
      ],
      en: [
        'Modular structure across three sub-teams: balloon/flight, gondola/electronics, and payload integration.',
        'Real stratospheric testing in direct collaboration with LIP.',
        'Featured in Diário As Beiras and tvAAC news coverage.',
      ],
    },
    stack: ['Gôndola Modular', 'Telemetria', 'CAMO', 'Integração LIP'],
    standards: 'ECSS',
    milestone: {
      pt: 'Lançado com sucesso a 22/10/2024 no Aeródromo Municipal de Antanhol',
      en: 'Successfully launched on 22/10/2024 at Antanhol Municipal Airfield',
    },
  },
  {
    id: 'palt',
    image: 'assets/photos/electronics-pcb.png',
    name: 'PALT',
    codeName: 'EFACEC · Missão HERA',
    status: 'finished',
    scope: 'external',
    featured: true,
    year: '2023',
    partner: 'EFACEC',
    domain: { pt: 'Engenharia Mecânica · Cliente Externo', en: 'Mechanical Engineering · External Client' },
    tagline: {
      pt: 'Primeiro projeto industrial da Pollux Space: dispositivo mecânico flexível para o altímetro LiDAR PALT (missão HERA).',
      en: 'Pollux Space’s first external client project: flexible mechanical link for the PALT LiDAR altimeter (HERA mission).',
    },
    summary: {
      pt: 'Contratado pela EFACEC, o PALT (Planetary Altimeter) é um instrumento LiDAR de alta precisão integrado na missão espacial HERA, destinada a estudar o impacto da sonda DART (NASA) no sistema de asteroides Didymos. A Pollux desenvolveu um dispositivo mecânico de ligação flexível seguindo normas ECSS e revisões formais TRR e TRB.',
      en: 'Commissioned by EFACEC, PALT (Planetary Altimeter) is a high-precision LiDAR instrument integrated into the HERA mission studying NASA’s DART impact on the Didymos asteroid system. Pollux developed a flexible mechanical coupling device under ECSS standards and formal TRR/TRB reviews.',
    },
    technicalDetails: {
      pt: [
        'Desenvolvimento mecânico dividido entre investigação teórica e validação experimental.',
        'Regulado por normas ECSS com revisões formais TRR (Test Readiness Review) e TRB (Test Review Board).',
        'Classificado pela EFACEC como uma experiência positiva que superou as expectativas iniciais.',
      ],
      en: [
        'Mechanical engineering split between theoretical analysis and experimental validation.',
        'Governed by ECSS standards with formal TRR (Test Readiness Review) and TRB (Test Review Board).',
        'Praised by EFACEC as a positive experience that exceeded initial expectations.',
      ],
    },
    stack: ['Engenharia Mecânica', 'TRR / TRB', 'Validação Experimental'],
    standards: 'ECSS',
  },
  {
    id: 'antaeus',
    image: 'assets/photos/electronics-pcb.png',
    name: 'ANTAEUS',
    codeName: 'LIP · i-Astro',
    status: 'finished',
    scope: 'external',
    year: '2024–2025',
    partner: 'LIP (grupo i-Astro)',
    domain: { pt: 'Nanossatélite · Astrofísica de Altas Energias', en: 'Nanosatellite · High-Energy Astrophysics' },
    tagline: {
      pt: 'Contribuição para a carga útil científica de polarimetria gama num nanossatélite em órbita baixa terrestre.',
      en: 'Contribution to the gamma-ray polarimetry scientific payload for a Low Earth Orbit nanosatellite.',
    },
    summary: {
      pt: 'O ANTAEUS (Astrophysical Nanosatellite for Technological Advancement and high-Energy Universe Studies), liderado pelo grupo i-Astro do LIP, estuda fenómenos extremos do universo como supernovas e fusões de estrelas de neutrões. A equipa da Pollux integrou o desenvolvimento do instrumento de deteção de fotões com reconstrução de Compton e polarimetria de raios gama.',
      en: 'ANTAEUS (Astrophysical Nanosatellite for Technological Advancement and high-Energy Universe Studies), led by LIP’s i-Astro group, studies extreme cosmic events such as supernovae and neutron-star mergers. Pollux contributed to the photon-detection instrument applying Compton reconstruction and gamma-ray polarimetry.',
    },
    technicalDetails: {
      pt: [
        'Medição de energia de fotões em LEO e identificação de eventos únicos, duplos e múltiplos.',
        'Aplicação de reconstrução de Compton para distinguir sinal celeste de ruído de fundo e medir polarização.',
        'Desenvolvimento orientado por normas ECSS e articulação AIT com a indústria espacial portuguesa.',
      ],
      en: [
        'LEO photon energy measurement identifying single, double, and multiple sensor events.',
        'Compton reconstruction to separate celestial signal from background and extract polarization.',
        'Developed under ECSS standards targeting AIT collaboration with the Portuguese space sector.',
      ],
    },
    stack: ['Payload Científica', 'Polarimetria Gama', 'ECSS'],
    standards: 'ECSS',
  },
  {
    id: 'camo',
    image: 'assets/photos/electronics-pcb.png',
    name: 'CAMO',
    codeName: 'Modular Aerospace Communication',
    status: 'finished',
    scope: 'internal',
    year: '2023–2024',
    domain: { pt: 'Comunicações Rádio de Longo Alcance', en: 'Long-Range Radio Communications' },
    tagline: {
      pt: 'Sistema modular de comunicação por rádio para balões estratosféricos com alcance até 250 km.',
      en: 'Modular radio communication system for stratospheric balloons with up to 250 km range.',
    },
    summary: {
      pt: 'Criado para ultrapassar as limitações de comunicação identificadas no Thestias, o CAMO estabeleceu um padrão reutilizável de telemetria em tempo real para missões estratosféricas de diferentes escalas, servindo de base direta ao voo do Geminus.',
      en: 'Built to overcome communication limits identified during Thestias, CAMO established a reusable real-time telemetry standard for stratospheric missions of varying scale, directly supporting the Geminus flight.',
    },
    technicalDetails: {
      pt: [
        'Comunicação bidirecional em frequências de rádio com alcance projetado até 250 km.',
        'Documentação técnica e validação segundo normas ISO e ECSS.',
      ],
      en: [
        'Radio-frequency communication targeting up to 250 km link distance.',
        'Technical documentation and validation aligned with ISO and ECSS standards.',
      ],
    },
    stack: ['LoRa RFM9x', 'Python', 'PCB', 'Rádio'],
    standards: 'ISO / ECSS',
  },
  {
    id: 'thestias',
    image: 'assets/photos/hero-stratosphere.png',
    name: 'Thestias',
    status: 'finished',
    scope: 'internal',
    year: '2022',
    domain: { pt: 'Primeiro Balão Estratosférico', en: 'First Stratospheric Balloon' },
    tagline: {
      pt: 'O primeiro projeto in-house da Pollux Space: lançado a 21 de dezembro de 2022 no Aeródromo Bissaya Barreto.',
      en: 'Pollux Space’s first in-house project: launched on December 21, 2022 at Bissaya Barreto Airfield.',
    },
    summary: {
      pt: 'Desenvolvido ao longo de cerca de 6 meses e organizado em 5 work packages segundo normas ECSS, o Thestias marcou a estreia espacial da Pollux. Equipado com sensores de temperatura, pressão, humidade, altitude, GPS e rádio LoRa, deu origem a um artigo científico apresentado no Congresso Internacional de Astronáutica (IAC 2023) em Baku.',
      en: 'Developed over roughly 6 months across 5 work packages following ECSS standards, Thestias marked Pollux’s inaugural spaceflight. Equipped with temperature, pressure, humidity, altitude, GPS, and LoRa radio sensors, it led to a scientific paper presented at the International Astronautical Congress (IAC 2023) in Baku.',
    },
    technicalDetails: {
      pt: [
        'Sensores DHT11, pressão atmosférica, temperatura, altitude, GPS e telemetria LoRa (pyLoRa SX127x).',
        'Código e dados oficiais do voo disponíveis publicamente no GitHub da PolluxSpace.',
        'Apresentado no IAC 2023 (Baku, Azerbaijão) e noticiado no Campeão das Províncias e Notícias de Coimbra.',
      ],
      en: [
        'DHT11, atmospheric pressure, temperature, altitude, GPS sensors and LoRa telemetry (pyLoRa SX127x).',
        'Flight software and official datasets publicly available on the PolluxSpace GitHub.',
        'Presented at IAC 2023 (Baku, Azerbaijan) and covered by Campeão das Províncias and Notícias de Coimbra.',
      ],
    },
    stack: ['Python', 'LoRa SX127x', 'GPS', 'Sensores Atmosféricos'],
    standards: 'ECSS',
    githubUrl: 'https://github.com/PolluxSpace/Thestias',
    milestone: {
      pt: 'Lançado a 21/12/2022 · Artigo apresentado no IAC 2023',
      en: 'Launched 21/12/2022 · Paper presented at IAC 2023',
    },
  },
  {
    id: 'artie',
    image: 'assets/photos/electronics-pcb.png',
    name: 'Artie',
    status: 'finished',
    scope: 'internal',
    year: '2023',
    domain: { pt: 'Análise de Dados Científicos', en: 'Scientific Data Analysis' },
    tagline: {
      pt: 'Análise e visualização em MATLAB dos dados recolhidos durante o voo estratosférico do Thestias.',
      en: 'MATLAB data analysis and visualization of measurements collected during the Thestias flight.',
    },
    summary: {
      pt: 'Projeto dedicado ao tratamento, validação estatística e interpretação científica da telemetria recolhida pelo balão Thestias, apoiando a escrita do artigo apresentado no Congresso Internacional de Astronáutica em 2023.',
      en: 'Dedicated project for processing, validating, and interpreting telemetry gathered by the Thestias balloon, supporting the paper presented at the International Astronautical Congress in 2023.',
    },
    technicalDetails: {
      pt: [
        'Live Script MATLAB (`data_analysis.mlx`) público e reproduzível.',
        'Processamento de séries temporais de pressão, temperatura e altitude.',
      ],
      en: [
        'Public, reproducible MATLAB Live Script (`data_analysis.mlx`).',
        'Time-series processing of pressure, temperature, and altitude data.',
      ],
    },
    stack: ['MATLAB', 'Análise de Dados'],
    githubUrl: 'https://github.com/PolluxSpace/Artie',
  },
  {
    id: 'detach',
    image: 'assets/photos/electronics-pcb.png',
    name: 'DETACH',
    status: 'finished',
    scope: 'internal',
    year: '2023–2024',
    domain: { pt: 'Sistemas de Separação Mecânica', en: 'Mechanical Separation Systems' },
    tagline: {
      pt: 'Iterações de mecanismos de libertação e separação para cargas úteis estratosféricas.',
      en: 'Iterative release and separation mechanisms for stratospheric payloads.',
    },
    summary: {
      pt: 'Série de projetos concluídos (DETACH-01, DETACH-02 e DETACH-1.1) dedicados ao estudo e prototipagem de mecanismos fiáveis de separação para plataformas de alta altitude.',
      en: 'Series of completed projects (DETACH-01, DETACH-02, and DETACH-1.1) focused on designing and prototyping reliable separation mechanisms for high-altitude platforms.',
    },
    technicalDetails: {
      pt: [
        'Múltiplas iterações de conceção mecânica e testes controlados de libertação.',
        'Documentação técnica arquivada no repositório interno da associação.',
      ],
      en: [
        'Multiple mechanical design iterations and controlled release tests.',
        'Technical documentation archived in the association’s project repository.',
      ],
    },
    stack: ['Mecânica', 'Prototipagem', 'Testes'],
  },
  {
    id: 'oncontrol',
    image: 'assets/photos/electronics-pcb.png',
    name: 'ONCONTROL',
    status: 'finished',
    scope: 'internal',
    year: '2024',
    domain: { pt: 'Controlo & Automação', en: 'Control & Automation' },
    tagline: {
      pt: 'Projeto concluído focado em sistemas de controlo e monitorização técnica.',
      en: 'Completed project focused on control and technical monitoring systems.',
    },
    summary: {
      pt: 'Iniciativa técnica concluída no âmbito do Departamento de Projetos da Pollux Space, consolidando competências de engenharia de sistemas e documentação estruturada.',
      en: 'Completed technical initiative under Pollux Space’s Department of Projects, consolidating systems engineering and structured documentation skills.',
    },
    technicalDetails: {
      pt: [
        'Ciclo completo de especificação, implementação e fecho documental.',
      ],
      en: [
        'Full cycle from specification and implementation through documentation closeout.',
      ],
    },
    stack: ['Controlo', 'Sistemas Embebidos'],
  },
];
