export type Language = 'en' | 'pt'

export type RoleFocus = 'consultant' | 'backend' | 'fullstack'

export type WinningFraming = 'ownership' | 'consultancy'

export interface CvCustomizations {
  linkedinUrl: string
  githubUrl: string
  winningDates: string
  ridataDates: string
  roleFocus: RoleFocus
  winningFraming: WinningFraming
  optionalHighlightWinning: string
  optionalHighlightSofico: string
  optionalHighlightSimco: string
  simcoFullStackPeriod: string
  simcoSeniorPeriod: string
}

export const DEFAULT_CUSTOMIZATIONS: CvCustomizations = {
  linkedinUrl: 'https://www.linkedin.com/in/igorlnsilva/',
  githubUrl: 'https://github.com/igorlucas',
  winningDates: 'May 2026 – Present',
  ridataDates: 'Jan 2026 – May 2026',
  roleFocus: 'consultant',
  winningFraming: 'ownership',
  optionalHighlightWinning: '',
  optionalHighlightSofico: '',
  optionalHighlightSimco: '',
  simcoFullStackPeriod: 'Sep 2020 – Nov 2021',
  simcoSeniorPeriod: 'Nov 2021 – Mar 2022',
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  locationOrContext: string
  bullets: string[]
  stack?: string
}

export interface EarlierRoleItem {
  period: string
  role: string
  organization: string
  summary: string
}

export interface SkillGroup {
  label: string
  items: string
}

export interface CvContent {
  lang: Language
  labels: {
    summary: string
    skills: string
    coreStack: string
    additionalStack: string
    experience: string
    experienceContinued: string
    earlierCareer: string
    education: string
    certifications: string
    languages: string
    pageOf: (page: number, total: number) => string
    stackPrefix: string
  }
  personal: {
    name: string
    location: string
    phone: string
    email: string
  }
  headlines: Record<RoleFocus, string>
  summaries: Record<RoleFocus, string>
  pillars: { title: string; detail: string }[]
  coreSkills: SkillGroup[]
  additionalSkills: string
  page1Experience: (custom: CvCustomizations) => ExperienceItem[]
  page2Experience: (custom: CvCustomizations) => ExperienceItem[]
  earlierCareer: EarlierRoleItem[]
  education: { degree: string; detail?: string; institution: string }[]
  certifications: { name: string; issuer: string }[]
  languages: { language: string; level: string }[]
  linkedin: {
    headline: string
    about: string
    skills: string
    roles: { title: string; body: string }[]
    proofIdeas: { title: string; detail: string }[]
  }
}

function formatPtPeriod(period: string): string {
  return period
    .replace(/\bPresent\b/gi, 'Atual')
    .replace(/\bFeb\b/g, 'Fev')
    .replace(/\bApr\b/g, 'Abr')
    .replace(/\bMay\b/g, 'Mai')
    .replace(/\bAug\b/g, 'Ago')
    .replace(/\bSep\b/g, 'Set')
    .replace(/\bOct\b/g, 'Out')
    .replace(/\bDec\b/g, 'Dez')
}

export const CV_CONTENT: Record<Language, CvContent> = {
  en: {
    lang: 'en',
    labels: {
      summary: 'Executive Profile',
      skills: 'Technical Profile',
      coreStack: 'Core Production Stack',
      additionalStack: 'Additional & Specialized Experience',
      experience: 'Professional Experience',
      experienceContinued: 'Professional Experience (Continued)',
      earlierCareer: 'Earlier Career (2016 – 2019)',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
      pageOf: (page, total) => `Page ${page} of ${total}`,
      stackPrefix: 'Stack',
    },
    personal: {
      name: 'Igor Silva',
      location: 'Porto, Portugal',
      phone: '+351 935 400 333',
      email: 'igorlucas.ti@outlook.com',
    },
    headlines: {
      consultant: 'Senior Software Engineer & Technical Consultant · Enterprise Systems & Cloud Modernization',
      backend: 'Senior Backend & Cloud Software Engineer · .NET, Java, TypeScript, SQL & Kubernetes',
      fullstack: 'Senior Full-Stack Software Engineer · TypeScript, React/Next.js, .NET & Cloud Delivery',
    },
    summaries: {
      consultant:
        'Senior software engineer with +10 years building software, from Brazil to Portugal, then Belgium and Germany. Work covers GIS, healthcare, financial services, automotive, education, leisure, marketing, and customer loyalty. Currently consulting on national public-sector platforms for DGT, SPMS, and ERS. Combines software architecture and full-stack engineering with legacy-to-cloud modernization, DevSecOps, automated quality gates, and AI-assisted delivery workflows.',
      backend:
        'Senior backend and cloud engineer with +10 years designing, migrating, and operating mission-critical APIs and distributed systems across regulated industries. Proven track record modernizing monoliths into containerized microservices with .NET Core, Java (Quarkus, Spring Boot), Python (FastAPI), and Node.js/TypeScript, backed by PostgreSQL, SQL Server, Oracle, Kafka, Kubernetes, and DevSecOps practices across Azure and multi-cloud environments.',
      fullstack:
        'Senior full-stack software engineer with +10 years building resilient web platforms, internal portals, and data-driven dashboards across public-sector, healthcare, financial, and enterprise domains. Delivers end-to-end production software with TypeScript, React, Next.js, Angular, .NET Core, Java, and FastAPI, anchored by software architecture discipline, relational data modeling, containerization, CI/CD, and automated E2E/load testing.',
    },
    pillars: [
      {
        title: '+10 Years Building Software',
        detail: 'From Brazil to Portugal, then Belgium and Germany',
      },
      {
        title: 'Industries',
        detail: 'GIS, healthcare, financial services, automotive, education, leisure, marketing, customer loyalty',
      },
      {
        title: 'Delivery',
        detail: 'On demand, monolith to microservices, on-premise to cloud, DevSecOps, integrations, technology migrations',
      },
    ],
    coreSkills: [
      {
        label: 'Backend & APIs',
        items: 'C# / .NET Core, Java (Quarkus, Spring Boot), TypeScript / Node.js (Hono), Python (FastAPI), REST, GraphQL & Microservices',
      },
      {
        label: 'Frontend',
        items: 'React, Next.js, Angular, TypeScript',
      },
      {
        label: 'Data & Storage',
        items: 'PostgreSQL, SQL Server (T-SQL), Oracle Database (PL/SQL), Rook/Ceph (S3), MongoDB, Firebase, Firestore',
      },
      {
        label: 'Cloud, DevSecOps & QA',
        items: 'Microsoft Azure, Docker / Podman, Kubernetes, Harbor, CI/CD (Azure DevOps, GitHub Actions, GitLab CI), Playwright, k6, Selenium',
      },
    ],
    additionalSkills:
      'Software Architecture (CQRS, DDD, TDD), Event-Driven Architecture (Apache Kafka), Cloud & Legacy Migration, Observability (Grafana), Terraform, AWS, Google Cloud (GCP), Go, Flutter, ManticoreSearch, AI-Assisted Engineering (Cursor AI, GitHub Copilot).',
    page1Experience: (custom) => {
      const winningVerb =
        custom.winningFraming === 'ownership'
          ? {
              dgt: 'Engineered backend services and web modules for the new SNIT at the Directorate-General for Territory (DGT).',
              spms: 'Built STC, the portal for load and functional testing of SPMS services (Ministry of Health Shared Services), with object storage on Rook/Ceph (S3) and automated suites in Playwright, Selenium, and k6.',
              ers: 'Delivered production engineering work on the Sinas+ healthcare quality evaluation platform for Portugal’s Health Regulatory Authority (ERS).',
            }
          : {
              dgt: 'Delivered backend services and web modules for the new SNIT at the Directorate-General for Territory (DGT).',
              spms: 'Delivered STC, the portal for load and functional testing of SPMS services, including Rook/Ceph (S3) storage and automated suites in Playwright, Selenium, and k6.',
              ers: 'Provided senior engineering consultancy on the Sinas+ platform for Portugal’s Health Regulatory Authority (ERS) under public-sector delivery and compliance requirements.',
            }

      const winningBullets = [
        winningVerb.dgt,
        winningVerb.spms,
        winningVerb.ers,
        'Integrated AI-assisted development workflows (Cursor AI) with containerized deployments (Docker, Kubernetes) and GitLab CI / Azure DevOps pipelines to accelerate delivery without compromising reliability.',
      ]
      if (custom.optionalHighlightWinning.trim()) {
        winningBullets.push(custom.optionalHighlightWinning.trim())
      }

      return [
        {
          id: 'winning',
          company: 'Winning',
          role: 'Senior Consultant',
          period: custom.winningDates || 'May 2026 – Present',
          locationOrContext: 'Porto, Portugal · Hybrid · Portugal Public Sector (DGT, SPMS & ERS)',
          bullets: winningBullets,
          stack:
            '.NET Core (C#), TypeScript, Node.js, Hono, Next.js, React, Python (FastAPI), Java, SQL Server, PostgreSQL, Oracle, Rook/Ceph (S3), Docker, Kubernetes, k6, Playwright, GitLab CI, Azure DevOps, Cursor AI',
        },
        {
          id: 'ridata',
          company: 'Ridata',
          role: 'Software Engineer',
          period: custom.ridataDates || 'Jan 2026 – May 2026',
          locationOrContext: 'Remote · Legacy-to-Cloud Modernization & Data Platforms',
          bullets: [
            'Led the modernization of legacy monolithic systems, migrating core workloads to cloud-hosted microservices to improve scalability and maintainability.',
            'Designed and built REST and GraphQL APIs exposing analytical insights from Python data pipelines to strengthen cross-system interoperability.',
            'Developed tailored Angular dashboards enabling business users to explore operational metrics and data-analysis outputs directly.',
          ],
          stack:
            'Java, Spring Boot, Python (FastAPI, Notebooks), Angular, REST/GraphQL, PostgreSQL, ManticoreSearch, Firebase, Docker, GitHub, GitHub Copilot',
        },
      ]
    },
    page2Experience: (custom) => {
      const soficoBullets = [
        'Engineered and maintained Java / Quarkus microservices and client-driven APIs on MMP (Miles Microservice Platform), with occasional contributions to Miles Core ERP, for Deutsche Leasing and Volkswagen in Germany (team across Portugal, Belgium, and Germany).',
        'Built external integrations with banking systems and electric mobility (EV) transport service APIs, alongside Apache Kafka messaging and Oracle (PL/SQL) to PostgreSQL data integration.',
        'Operated containerized services on Microsoft Azure using Podman, Kubernetes, and Harbor, supported by CI/CD automation (GitHub Actions, Jenkins) and production observability (Grafana, Komodo).',
        'Strengthened code quality and release consistency through peer code reviews and Scrum delivery across international engineering teams.',
      ]
      if (custom.optionalHighlightSofico.trim()) {
        soficoBullets.push(custom.optionalHighlightSofico.trim())
      }

      const simcoSeniorBullets = [
        'Technical lead for the online scheduling and payment application alongside other senior engineers, mentoring and supporting junior and mid-level developers.',
      ]
      if (custom.optionalHighlightSimco.trim()) {
        simcoSeniorBullets.push(custom.optionalHighlightSimco.trim())
      }
      const simcoFullStackBullets = [
        'Built the scheduling system for medical consultations and exams and maintained the online payment flows.',
      ]
      const simcoStack = 'C#, .NET Core, Angular, Oracle Database (PL/SQL), Oracle Cloud, Bitbucket, Jira'

      return [
        {
          id: 'sofico',
          company: 'Sofico',
          role: 'Software Engineer',
          period: '2023 – 2025',
          locationOrContext: 'MMP · Miles Microservice Platform · Deutsche Leasing & Volkswagen (Germany)',
          bullets: soficoBullets,
          stack:
            'Java, Quarkus, PostgreSQL, Oracle (PL/SQL), Apache Kafka, Podman, Kubernetes, Harbor, Azure, GitHub Actions, Jenkins, Grafana, Komodo',
        },
        {
          id: 'indico',
          company: 'Indico Innovation',
          role: 'Software Developer',
          period: '2022 – 2023',
          locationOrContext: 'Multi-Sector Software Factory & Innovation Studio',
          bullets: [
            'Delivered end-to-end backend services (Python, Go, Node.js) and web/mobile applications (React, Angular, Flutter) across diverse client domains.',
            'Implemented PostgreSQL and Firebase data layers with multi-cloud deployments on Google Cloud (GCP) and Azure via GitHub Actions and Jenkins.',
          ],
          stack: 'Python, Go, Node.js, React, Angular, Flutter, PostgreSQL, Firebase, GCP, Azure, GitHub Actions, Jenkins',
        },
        {
          id: 'simco-senior',
          company: 'SIMCo Healthcare',
          role: 'Senior Full Stack Developer',
          period: custom.simcoSeniorPeriod.trim() || 'Nov 2021 – Mar 2022',
          locationOrContext: 'Fortaleza, Brazil · promoted in the same team',
          bullets: simcoSeniorBullets,
        },
        {
          id: 'simco-fullstack',
          company: 'SIMCo Healthcare',
          role: 'Full Stack Developer',
          period: custom.simcoFullStackPeriod.trim() || 'Sep 2020 – Nov 2021',
          locationOrContext: 'Fortaleza, Brazil · scheduling and payments',
          bullets: simcoFullStackBullets,
          stack: simcoStack,
        },
        {
          id: 'fortes',
          company: 'Fortes Tecnologia',
          role: 'Software Developer',
          period: '2019 – 2020',
          locationOrContext: 'Fortes Web Financeiro (FWF) · Accounting & Corporate Finance',
          bullets: [
            'Developed and maintained the FWF financial platform built on CQRS and microservices using C#, .NET Core, Entity Framework, SQL Server (T-SQL), and AWS.',
            'Practiced DDD and TDD with continuous unit testing (NCrunch, TeamCity) and CI/CD pipelines (GitHub Actions, Jenkins).',
          ],
          stack: 'C#, .NET Core, Entity Framework, CQRS, DDD/TDD, SQL Server (T-SQL), AWS, AureliaJS, TeamCity',
        },
      ]
    },
    earlierCareer: [
      {
        period: '2018 – 2019',
        role: 'Trainee',
        organization: 'IVIA',
        summary: 'Client projects across education, government/finance, and leisure (.NET, Spring Boot, Angular, React, Azure/AWS).',
      },
      {
        period: '2017 – 2018',
        role: 'Intern',
        organization: 'Organização Educacional Farias Brito',
        summary: 'Developed and maintained the SGENET educational portal (ASP.NET MVC, C#, T-SQL, Oracle PL/SQL).',
      },
      {
        period: '2016 – 2017',
        role: 'Intern',
        organization: 'Conselho Regional de Administração',
        summary: 'Contributed to internal management systems using Java (JPA, JSF) and MySQL.',
      },
    ],
    education: [
      {
        degree: 'Postgraduate in Software Engineering with DevOps and Agile',
        detail: 'Specialization',
        institution: 'Universidade Estadual do Ceará (UECE)',
      },
      {
        degree: 'Bachelor of Information Systems',
        institution: 'UNIFANOR WYDEN',
      },
    ],
    certifications: [
      { name: 'AZ-900: Microsoft Azure Fundamentals', issuer: 'Microsoft' },
      { name: 'ITIL Foundation Certificate', issuer: 'PeopleCert' },
      { name: 'Scrum Foundation Professional (SFPC)', issuer: 'CertiProf' },
      { name: 'DevOps Essentials Professional (DEPC)', issuer: 'CertiProf' },
    ],
    languages: [
      { language: 'Portuguese', level: 'Native' },
      { language: 'English', level: 'Professional Working Proficiency (B2)' },
    ],
    linkedin: {
      headline:
        'Senior Software Engineer & Technical Consultant | .NET · Java · TypeScript · Kubernetes | Public Sector, Healthcare, GIS & Enterprise | Porto',
      about: `Senior software engineer with +10 years building production software — from Brazil to Portugal, then Belgium and Germany.

I design and ship systems that have to stay up: national public platforms, healthcare, GIS, financial services, and automotive leasing. The work I do most is moving software from monolith to microservices and from on-premise to cloud, with integrations, DevSecOps, and automated quality in the path to production.

Today I am a Senior Consultant at Winning (Porto, hybrid), on Portuguese public-sector platforms:
• DGT — the new SNIT
• SPMS — STC, the load and functional testing portal for Ministry of Health services (Playwright, Selenium, k6, Rook/Ceph S3)
• ERS — Sinas+

Before that: legacy-to-cloud modernization at Ridata; Java / Quarkus on MMP (Miles Microservice Platform) at Sofico for Deutsche Leasing and Volkswagen in Germany, including banking and electric-mobility APIs, Kafka, Harbor, and Kubernetes; and technical lead on healthcare scheduling and payments at SIMCo.

Stack I use in production: C# / .NET Core, Java (Quarkus, Spring Boot), TypeScript (Node.js, React, Next.js, Angular), Python (FastAPI), PostgreSQL, SQL Server, Oracle, Kafka, Azure, Kubernetes.

Based in Porto. Happy to talk with engineering leaders working on modernization, integrations, or regulated platforms.`,
      skills:
        '.NET Core, C#, Java, Quarkus, Spring Boot, TypeScript, Node.js, React, Next.js, Angular, Python, FastAPI, PostgreSQL, SQL Server, Oracle, Apache Kafka, Kubernetes, Docker, Microsoft Azure, DevSecOps, CI/CD, Playwright, k6, Microservices, REST APIs, GraphQL',
      roles: [
        {
          title: 'Winning · Senior Consultant (May 2026 – Present)',
          body: `Senior Consultant at Winning, Porto (hybrid), on national Portuguese public-sector platforms.

• Engineered backend services and web modules for the new SNIT at the Directorate-General for Territory (DGT).
• Built STC, the portal for load and functional testing of SPMS services, with Rook/Ceph (S3) and automated suites in Playwright, Selenium, and k6.
• Delivered production engineering on Sinas+ for the Health Regulatory Authority (ERS).
• Paired AI-assisted delivery (Cursor) with Docker, Kubernetes, GitLab CI, and Azure DevOps.

Stack: .NET Core (C#), TypeScript, Node.js, Hono, Next.js, React, Python (FastAPI), Java, SQL Server, PostgreSQL, Oracle, Rook/Ceph, Docker, Kubernetes, k6, Playwright.`,
        },
        {
          title: 'Ridata · Software Engineer (Jan 2026 – May 2026)',
          body: `Remote. Legacy-to-cloud modernization and data platforms.

• Led the move of legacy monoliths to cloud-hosted microservices.
• Designed REST and GraphQL APIs exposing analytical results from Python data pipelines.
• Built Angular dashboards so business users could read operational metrics directly.

Stack: Java, Spring Boot, Python (FastAPI), Angular, PostgreSQL, ManticoreSearch, Firebase, Docker.`,
        },
        {
          title: 'Sofico · Software Engineer (2023 – 2025)',
          body: `MMP (Miles Microservice Platform) for Deutsche Leasing and Volkswagen in Germany. Engineering team across Portugal, Belgium, and Germany. Occasional work on Miles Core ERP.

• Built client-driven Java / Quarkus microservices and APIs.
• Integrated banking systems and electric-mobility (EV) transport service APIs, with Apache Kafka and Oracle (PL/SQL) to PostgreSQL.
• Ran containers on Azure with Podman, Kubernetes, and Harbor; CI/CD on GitHub Actions and Jenkins; observability with Grafana.

Stack: Java, Quarkus, PostgreSQL, Oracle, Kafka, Kubernetes, Harbor, Azure.`,
        },
        {
          title: 'SIMCo Healthcare · Senior Full Stack Developer (Nov 2021 – Mar 2022)',
          body: `Fortaleza, Brazil. Promoted in the same team.

Technical lead for the online scheduling and payment application, alongside other senior engineers, mentoring junior and mid-level developers.

Stack: C#, .NET Core, Angular, Oracle (PL/SQL), Oracle Cloud.`,
        },
        {
          title: 'SIMCo Healthcare · Full Stack Developer (Sep 2020 – Nov 2021)',
          body: `Fortaleza, Brazil.

Built the scheduling system for medical consultations and exams and maintained the online payment flows.

Stack: C#, .NET Core, Angular, Oracle (PL/SQL), Oracle Cloud.`,
        },
      ],
      proofIdeas: [
        {
          title: '1. Publicar 1 nota técnica sobre migração Oracle (PL/SQL) → PostgreSQL',
          detail:
            'Sem revelar código de cliente: 5 lições práticas de compatibilidade, tipos de dados e validação de regressão que viveste na Sofico. Gera autoridade imediata junto de CTOs e Engineering Managers.',
        },
        {
          title: '2. Partilhar como fechar o ciclo entre Cursor AI + Playwright + k6',
          detail:
            'Em 2026 toda a gente escreve “AI” no CV. Mostrar como usas testes E2E e testes de carga automatizados para validar entregas aceleradas por IA separa um sénior real de quem só usa autocomplete.',
        },
        {
          title: '3. Próxima certificação (se quiseres subir de nível)',
          detail:
            'A AZ-900 é fundação. Uma AZ-204 (Azure Developer Associate) ou CKAD / AWS Solutions Architect Associate coloca o bloco de certificações no mesmo patamar que o teu título de Senior Consultant.',
        },
      ],
    },
  },
  pt: {
    lang: 'pt',
    labels: {
      summary: 'Perfil Executivo',
      skills: 'Perfil Técnico',
      coreStack: 'Stack Principal em Produção',
      additionalStack: 'Experiência Complementar e Especializada',
      experience: 'Experiência Profissional',
      experienceContinued: 'Experiência Profissional (Continuação)',
      earlierCareer: 'Início de Carreira (2016 – 2019)',
      education: 'Formação Académica',
      certifications: 'Certificações',
      languages: 'Idiomas',
      pageOf: (page, total) => `Página ${page} de ${total}`,
      stackPrefix: 'Stack',
    },
    personal: {
      name: 'Igor Silva',
      location: 'Porto, Portugal',
      phone: '+351 935 400 333',
      email: 'igorlucas.ti@outlook.com',
    },
    headlines: {
      consultant: 'Engenheiro de Software Sénior & Consultor Técnico · Sistemas Críticos e Modernização Cloud',
      backend: 'Engenheiro de Software Backend & Cloud Sénior · .NET, Java, TypeScript, SQL & Kubernetes',
      fullstack: 'Engenheiro de Software Full-Stack Sénior · TypeScript, React/Next.js, .NET & Cloud',
    },
    summaries: {
      consultant:
        'Engenheiro de software sénior com +10 anos a desenvolver software, do Brasil para Portugal, depois Bélgica e Alemanha. O trabalho cobre GIS, saúde, financeiro, automotivo, educação, lazer, marketing e fidelização de clientes. Atualmente consultor sénior em plataformas nacionais do Estado português para a DGT, SPMS e ERS. Combina arquitetura de software e engenharia full-stack com modernização de legado para cloud, DevSecOps, qualidade automatizada e entrega assistida por IA.',
      backend:
        'Engenheiro backend e cloud sénior com +10 anos a desenhar, migrar e operar APIs e sistemas distribuídos críticos em setores regulados. Histórico comprovado na modernização de monolitos para microserviços contentorizados com .NET Core, Java (Quarkus, Spring Boot), Python (FastAPI) e Node.js/TypeScript, suportados por PostgreSQL, SQL Server, Oracle, Kafka, Kubernetes e práticas DevSecOps em Azure e ambientes multi-cloud.',
      fullstack:
        'Engenheiro full-stack sénior com +10 anos a construir plataformas web resilientes, portais críticos e dashboards analíticos nos setores público, saúde, financeiro e empresarial. Entrega ponta a ponta em TypeScript, React, Next.js, Angular, .NET Core, Java e FastAPI, com base sólida em arquitetura de software, modelação relacional, contentorização, CI/CD e testes automatizados E2E e de carga.',
    },
    pillars: [
      {
        title: '+10 Anos a Desenvolver Software',
        detail: 'Do Brasil para Portugal, depois Bélgica e Alemanha',
      },
      {
        title: 'Setores',
        detail: 'GIS, saúde, financeiro, automotivo, educação, lazer, marketing, fidelização de clientes',
      },
      {
        title: 'Entrega',
        detail: 'Sob demanda, monolito para microserviços, on-premise para cloud, DevSecOps, integrações, migrações de tecnologias',
      },
    ],
    coreSkills: [
      {
        label: 'Backend & APIs',
        items: 'C# / .NET Core, Java (Quarkus, Spring Boot), TypeScript / Node.js (Hono), Python (FastAPI), REST, GraphQL & Microserviços',
      },
      {
        label: 'Frontend',
        items: 'React, Next.js, Angular, TypeScript',
      },
      {
        label: 'Dados & Storage',
        items: 'PostgreSQL, SQL Server (T-SQL), Oracle Database (PL/SQL), Rook/Ceph (S3), MongoDB, Firebase, Firestore',
      },
      {
        label: 'Cloud, DevSecOps & QA',
        items: 'Microsoft Azure, Docker / Podman, Kubernetes, Harbor, CI/CD (Azure DevOps, GitHub Actions, GitLab CI), Playwright, k6, Selenium',
      },
    ],
    additionalSkills:
      'Arquitetura de Software (CQRS, DDD, TDD), Arquitetura Orientada a Eventos (Apache Kafka), Migração Cloud & Legado, Observabilidade (Grafana), Terraform, AWS, Google Cloud (GCP), Go, Flutter, ManticoreSearch, Engenharia Assistida por IA (Cursor AI, GitHub Copilot).',
    page1Experience: (custom) => {
      const winningVerb =
        custom.winningFraming === 'ownership'
          ? {
              dgt: 'Desenvolvimento de serviços backend e módulos web para o novo SNIT da Direção-Geral do Território (DGT).',
              spms: 'Construção do portal STC de testes de carga e funcionais para os serviços dos SPMS (Serviços Partilhados do Ministério da Saúde), com armazenamento de objetos em Rook/Ceph (S3) e suites em Playwright, Selenium e k6.',
              ers: 'Entrega de engenharia em produção no projeto Sinas+ para a Entidade Reguladora da Saúde (ERS) em Portugal.',
            }
          : {
              dgt: 'Entrega de serviços backend e módulos web para o novo SNIT da Direção-Geral do Território (DGT).',
              spms: 'Entrega do portal STC de testes de carga e funcionais para os serviços dos SPMS, incluindo Rook/Ceph (S3) e suites em Playwright, Selenium e k6.',
              ers: 'Consultoria de engenharia sénior no projeto Sinas+ da Entidade Reguladora da Saúde (ERS), em contexto de elevada exigência regulatória.',
            }

      const winningBullets = [
        winningVerb.dgt,
        winningVerb.spms,
        winningVerb.ers,
        'Integração de fluxos de engenharia assistida por IA (Cursor AI) com entregas contentorizadas (Docker, Kubernetes) e pipelines GitLab CI / Azure DevOps, acelerando entregas com controlo de qualidade em produção.',
      ]
      if (custom.optionalHighlightWinning.trim()) {
        winningBullets.push(custom.optionalHighlightWinning.trim())
      }

      return [
        {
          id: 'winning',
          company: 'Winning',
          role: 'Consultor Sénior',
          period: formatPtPeriod(custom.winningDates || 'May 2026 – Present'),
          locationOrContext: 'Porto, Portugal · Híbrido · Setor Público Português (DGT, SPMS & ERS)',
          bullets: winningBullets,
          stack:
            '.NET Core (C#), TypeScript, Node.js, Hono, Next.js, React, Python (FastAPI), Java, SQL Server, PostgreSQL, Oracle, Rook/Ceph (S3), Docker, Kubernetes, k6, Playwright, GitLab CI, Azure DevOps, Cursor AI',
        },
        {
          id: 'ridata',
          company: 'Ridata',
          role: 'Engenheiro de Software',
          period: formatPtPeriod(custom.ridataDates || 'Jan 2026 – May 2026'),
          locationOrContext: 'Remoto · Modernização Legacy-to-Cloud & Plataformas de Dados',
          bullets: [
            'Liderança na modernização de sistemas legados monolíticos, migrando cargas críticas para microserviços na cloud com ganhos de escalabilidade e manutenibilidade.',
            'Conceção e implementação de APIs REST e GraphQL para expor resultados de pipelines analíticos em Python e reforçar a interoperabilidade entre sistemas.',
            'Desenvolvimento de dashboards à medida em Angular para facilitar a visualização e análise de dados operacionais por utilizadores de negócio.',
          ],
          stack:
            'Java, Spring Boot, Python (FastAPI, Notebooks), Angular, REST/GraphQL, PostgreSQL, ManticoreSearch, Firebase, Docker, GitHub, GitHub Copilot',
        },
      ]
    },
    page2Experience: (custom) => {
      const soficoBullets = [
        'Desenvolvimento e evolução de microserviços e APIs à medida em Java / Quarkus na MMP (Miles Microservice Platform), com contributos pontuais no Miles Core ERP, para a Deutsche Leasing e a Volkswagen na Alemanha (equipa entre Portugal, Bélgica e Alemanha).',
        'Integração com sistemas bancários e APIs de serviços de mobilidade elétrica (EV), em conjunto com mensageria Apache Kafka e integração de Oracle (PL/SQL) para PostgreSQL.',
        'Operação de serviços contentorizados em Microsoft Azure com Podman, Kubernetes e Harbor, automação CI/CD (GitHub Actions, Jenkins) e observabilidade em produção (Grafana, Komodo).',
        'Participação ativa em code reviews e entregas Scrum internacionais para assegurar consistência arquitetural e qualidade de código.',
      ]
      if (custom.optionalHighlightSofico.trim()) {
        soficoBullets.push(custom.optionalHighlightSofico.trim())
      }

      const simcoSeniorBullets = [
        'Liderança técnica da aplicação de agendamento e pagamentos online em conjunto com outros engenheiros seniores, acompanhando e dando mentoria a desenvolvedores juniores e plenos.',
      ]
      if (custom.optionalHighlightSimco.trim()) {
        simcoSeniorBullets.push(custom.optionalHighlightSimco.trim())
      }
      const simcoFullStackBullets = [
        'Desenvolvimento do sistema de agendamento de consultas e exames e manutenção dos pagamentos online.',
      ]
      const simcoStack = 'C#, .NET Core, Angular, Oracle Database (PL/SQL), Oracle Cloud, Bitbucket, Jira'

      return [
        {
          id: 'sofico',
          company: 'Sofico',
          role: 'Engenheiro de Software',
          period: '2023 – 2025',
          locationOrContext: 'MMP · Miles Microservice Platform · Deutsche Leasing e Volkswagen (Alemanha)',
          bullets: soficoBullets,
          stack:
            'Java, Quarkus, PostgreSQL, Oracle (PL/SQL), Apache Kafka, Podman, Kubernetes, Harbor, Azure, GitHub Actions, Jenkins, Grafana, Komodo',
        },
        {
          id: 'indico',
          company: 'Indico Innovation',
          role: 'Desenvolvedor de Software',
          period: '2022 – 2023',
          locationOrContext: 'Software Factory & Inovação Multissetorial',
          bullets: [
            'Entrega ponta a ponta de serviços backend (Python, Go, Node.js) e aplicações web/mobile (React, Angular, Flutter) em projetos de múltiplos setores.',
            'Implementação de bases de dados (PostgreSQL, Firebase) e deploys automatizados em Google Cloud (GCP) e Azure com GitHub Actions e Jenkins.',
          ],
          stack: 'Python, Go, Node.js, React, Angular, Flutter, PostgreSQL, Firebase, GCP, Azure, GitHub Actions, Jenkins',
        },
        {
          id: 'simco-senior',
          company: 'SIMCo Healthcare',
          role: 'Desenvolvedor Full Stack Sénior',
          period: formatPtPeriod(custom.simcoSeniorPeriod.trim() || 'Nov 2021 – Mar 2022'),
          locationOrContext: 'Fortaleza, Brasil · promoção na mesma equipa',
          bullets: simcoSeniorBullets,
        },
        {
          id: 'simco-fullstack',
          company: 'SIMCo Healthcare',
          role: 'Desenvolvedor Full Stack',
          period: formatPtPeriod(custom.simcoFullStackPeriod.trim() || 'Sep 2020 – Nov 2021'),
          locationOrContext: 'Fortaleza, Brasil · agendamento e pagamentos',
          bullets: simcoFullStackBullets,
          stack: simcoStack,
        },
        {
          id: 'fortes',
          company: 'Fortes Tecnologia',
          role: 'Desenvolvedor de Software',
          period: '2019 – 2020',
          locationOrContext: 'Fortes Web Financeiro (FWF) · Gestão Financeira & Contabilidade',
          bullets: [
            'Evolução da plataforma financeira FWF em arquitetura CQRS e microserviços com C#, .NET Core, Entity Framework, SQL Server (T-SQL) e AWS.',
            'Aplicação de práticas DDD e TDD com testes unitários contínuos (NCrunch, TeamCity) e pipelines CI/CD (GitHub Actions, Jenkins).',
          ],
          stack: 'C#, .NET Core, Entity Framework, CQRS, DDD/TDD, SQL Server (T-SQL), AWS, AureliaJS, TeamCity',
        },
      ]
    },
    earlierCareer: [
      {
        period: '2018 – 2019',
        role: 'Trainee',
        organization: 'IVIA',
        summary: 'Projetos para clientes nos setores de educação, governo/finanças e lazer (.NET, Spring Boot, Angular, React, Azure/AWS).',
      },
      {
        period: '2017 – 2018',
        role: 'Estágio',
        organization: 'Organização Educacional Farias Brito',
        summary: 'Desenvolvimento e manutenção do portal educacional SGENET (ASP.NET MVC, C#, T-SQL, Oracle PL/SQL).',
      },
      {
        period: '2016 – 2017',
        role: 'Estágio',
        organization: 'Conselho Regional de Administração',
        summary: 'Participação no desenvolvimento de sistema interno de gestão em Java (JPA, JSF) e MySQL.',
      },
    ],
    education: [
      {
        degree: 'Pós-Graduação em Engenharia de Software com DevOps e Agile',
        detail: 'Especialização',
        institution: 'Universidade Estadual do Ceará (UECE)',
      },
      {
        degree: 'Bacharelado em Sistemas de Informação',
        institution: 'UNIFANOR WYDEN',
      },
    ],
    certifications: [
      { name: 'AZ-900: Microsoft Azure Fundamentals', issuer: 'Microsoft' },
      { name: 'ITIL Foundation Certificate', issuer: 'PeopleCert' },
      { name: 'Scrum Foundation Professional (SFPC)', issuer: 'CertiProf' },
      { name: 'DevOps Essentials Professional (DEPC)', issuer: 'CertiProf' },
    ],
    languages: [
      { language: 'Português', level: 'Nativo' },
      { language: 'Inglês', level: 'Profissional (B2)' },
    ],
    linkedin: {
      headline:
        'Senior Software Engineer & Technical Consultant | .NET · Java · TypeScript · Kubernetes | Setor Público, Saúde, GIS & Enterprise | Porto',
      about: `Engenheiro de software sénior com +10 anos a construir software em produção — do Brasil para Portugal, depois Bélgica e Alemanha.

Trabalho em sistemas que têm de ficar de pé: plataformas nacionais, saúde, GIS, serviços financeiros e leasing automóvel. O que faço com mais frequência é passar software de monolito para microserviços e de on-premise para cloud, com integrações, DevSecOps e qualidade automatizada no caminho até produção.

Hoje sou Senior Consultant na Winning (Porto, híbrido), em plataformas do setor público português:
• DGT — o novo SNIT
• SPMS — STC, portal de testes de carga e funcionais dos serviços do Ministério da Saúde (Playwright, Selenium, k6, Rook/Ceph S3)
• ERS — Sinas+

Antes: modernização de legado para cloud na Ridata; Java / Quarkus na MMP (Miles Microservice Platform) na Sofico, para a Deutsche Leasing e a Volkswagen na Alemanha, com APIs bancárias e de mobilidade elétrica, Kafka, Harbor e Kubernetes; e liderança técnica da aplicação de agendamento e pagamentos na SIMCo.

Stack em produção: C# / .NET Core, Java (Quarkus, Spring Boot), TypeScript (Node.js, React, Next.js, Angular), Python (FastAPI), PostgreSQL, SQL Server, Oracle, Kafka, Azure, Kubernetes.

Baseado no Porto. Aberto a falar com líderes de engenharia em modernização, integrações ou plataformas reguladas.`,
      skills:
        '.NET Core, C#, Java, Quarkus, Spring Boot, TypeScript, Node.js, React, Next.js, Angular, Python, FastAPI, PostgreSQL, SQL Server, Oracle, Apache Kafka, Kubernetes, Docker, Microsoft Azure, DevSecOps, CI/CD, Playwright, k6, Microservices, REST APIs, GraphQL',
      roles: [
        {
          title: 'Winning · Senior Consultant (Mai 2026 – Atual)',
          body: `Senior Consultant na Winning, Porto (híbrido), em plataformas nacionais do setor público português.

• Desenvolvimento de serviços backend e módulos web para o novo SNIT da Direção-Geral do Território (DGT).
• Construção do portal STC de testes de carga e funcionais para os serviços dos SPMS, com Rook/Ceph (S3) e suites em Playwright, Selenium e k6.
• Engenharia em produção no Sinas+ da Entidade Reguladora da Saúde (ERS).
• Entrega assistida por IA (Cursor) com Docker, Kubernetes, GitLab CI e Azure DevOps.

Stack: .NET Core (C#), TypeScript, Node.js, Hono, Next.js, React, Python (FastAPI), Java, SQL Server, PostgreSQL, Oracle, Rook/Ceph, Docker, Kubernetes, k6, Playwright.`,
        },
        {
          title: 'Ridata · Software Engineer (Jan 2026 – Mai 2026)',
          body: `Remoto. Modernização de legado para cloud e plataformas de dados.

• Liderança na passagem de monolitos legados para microserviços na cloud.
• APIs REST e GraphQL a expor resultados de pipelines analíticos em Python.
• Dashboards em Angular para leitura direta de métricas operacionais.

Stack: Java, Spring Boot, Python (FastAPI), Angular, PostgreSQL, ManticoreSearch, Firebase, Docker.`,
        },
        {
          title: 'Sofico · Software Engineer (2023 – 2025)',
          body: `MMP (Miles Microservice Platform) para a Deutsche Leasing e a Volkswagen na Alemanha. Equipa entre Portugal, Bélgica e Alemanha. Contributos pontuais no Miles Core ERP.

• Microserviços e APIs à medida em Java / Quarkus.
• Integração com sistemas bancários e APIs de mobilidade elétrica (EV), com Apache Kafka e Oracle (PL/SQL) para PostgreSQL.
• Contentores em Azure com Podman, Kubernetes e Harbor; CI/CD em GitHub Actions e Jenkins; observabilidade com Grafana.

Stack: Java, Quarkus, PostgreSQL, Oracle, Kafka, Kubernetes, Harbor, Azure.`,
        },
        {
          title: 'SIMCo Healthcare · Senior Full Stack Developer (Nov 2021 – Mar 2022)',
          body: `Fortaleza, Brasil. Promoção na mesma equipa.

Liderança técnica da aplicação de agendamento e pagamentos online, em conjunto com outros engenheiros seniores, com mentoria a desenvolvedores juniores e plenos.

Stack: C#, .NET Core, Angular, Oracle (PL/SQL), Oracle Cloud.`,
        },
        {
          title: 'SIMCo Healthcare · Full Stack Developer (Set 2020 – Nov 2021)',
          body: `Fortaleza, Brasil.

Desenvolvimento do sistema de agendamento de consultas e exames e manutenção dos pagamentos online.

Stack: C#, .NET Core, Angular, Oracle (PL/SQL), Oracle Cloud.`,
        },
      ],
      proofIdeas: [
        {
          title: '1. Publicar 1 nota técnica sobre integração Oracle (PL/SQL) → PostgreSQL',
          detail:
            'Sem expor dados de cliente: 5 lições práticas de compatibilidade, tipos e validação de regressão vividas na Sofico. Gera autoridade imediata junto de CTOs e Engineering Managers.',
        },
        {
          title: '2. Partilhar o fluxo Cursor AI + Playwright + k6 em sistemas críticos',
          detail:
            'Em 2026 todos listam IA no CV. Mostrar como combinas velocidade com testes E2E e de carga automatizados diferencia um engenheiro sénior de quem só usa autocomplete.',
        },
        {
          title: '3. Próxima certificação de peso (opcional)',
          detail:
            'A AZ-900 é fundação. Uma AZ-204 (Azure Developer Associate) ou CKAD / AWS Solutions Architect Associate coloca o bloco de certificações ao nível do teu título de Senior Consultant.',
        },
      ],
    },
  },
}

export interface ComparisonRow {
  dimension: string
  before: string
  after: string
  whyItMatters: string
}

export const BEFORE_AFTER_ROWS: ComparisonRow[] = [
  {
    dimension: 'Extensão e foco',
    before: '5 páginas; formação abre o CV e estágios de 2016–2019 ocupam ~1,5 páginas.',
    after: 'Exatamente 2 páginas A4; experiência recente no topo e estágios condensados em 3 linhas.',
    whyItMatters: 'Recrutadores e diretores técnicos decidem nos primeiros 20 segundos na Página 1.',
  },
  {
    dimension: 'Posicionamento',
    before: '“Passionate about digital transformation… agile mindset… turn ideas into reality.”',
    after: 'Engenheiro sénior de sistemas críticos e modernização cloud em setor público (DGT, SPMS, ERS), saúde e financeiro (VW, Deutsche Leasing).',
    whyItMatters: 'Autoridade vem de domínio regulado e entrega real, não de adjetivos genéricos.',
  },
  {
    dimension: 'Linguagem de senioridade',
    before: '“Support in the development of…” repetido 3x no cargo de Senior Consultant.',
    after: 'Verbos de entrega e engenharia (Engineered, Built, Delivered) com opção de enquadramento de consultoria.',
    whyItMatters: 'Alinha o texto ao nível salarial e de responsabilidade de um Senior Consultant.',
  },
  {
    dimension: 'Precisão e inglês',
    before: 'Erros visíveis (“Alocated”, “beetween”, “PostgresSQL”, “Portugues”, “Working ahead of”), Ridata sem datas e versões datadas (Node.js 26).',
    after: 'Inglês executivo limpo, datas consistentes em toda a linha temporal e nomes estáveis de tecnologia.',
    whyItMatters: 'Elimina fricção instantânea em entrevistas internacionais (PT / BE / DE / remoto EU).',
  },
  {
    dimension: 'Competências e IA (2026)',
    before: 'Lista plana de 40+ itens misturando Kubernetes com HTML, Heroku, Eclipse e NetBeans; Cursor/Copilot como badges soltos.',
    after: 'Matriz em 2 camadas (Core em Produção vs Complementar) e IA ligada a qualidade automatizada (Playwright, k6, CI/CD).',
    whyItMatters: 'Passa nos filtros ATS e transmite critério técnico de quem sabe priorizar.',
  },
]
