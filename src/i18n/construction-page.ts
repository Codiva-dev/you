import type { Locale } from "@/i18n/types";

export interface ConstructionServiceItem {
  id: string;
  title: string;
  body: string;
  tags: readonly string[];
}

export interface ConstructionPortfolioItem {
  typeLabel: string;
  name: string;
  location: string;
  imageSrc: string;
}

export interface ConstructionCopy {
  title: string;
  description: string;
  hero: {
    titleLines: readonly string[];
    /** Índice (0-based) de la línea en cursiva / énfasis. */
    emphasisLineIndex: number;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    badgeValue: string;
    badgeLabel: string;
    imageSrc: string;
    imageAlt: string;
  };
  services: {
    sectionLabel: string;
    title: string;
    intro: string;
    items: readonly ConstructionServiceItem[];
  };
  process: {
    sectionLabel: string;
    title: string;
    intro: string;
    steps: readonly { title: string; detail: string }[];
  };
  portfolio: {
    sectionLabel: string;
    title: string;
    intro: string;
    items: readonly ConstructionPortfolioItem[];
  };
  differentiators: {
    sectionLabel: string;
    title: string;
    items: readonly { title: string; body: string }[];
    statValue: string;
    statCaption: string;
    imageSrc: string;
    imageAlt: string;
  };
  /** Franja final antes del pie — mismo ritmo que Nuestra propuesta / contacto. */
  closing: {
    title: string;
    lead: string;
    contactCta: string;
    portfolioCta: string;
  };
}

export const CONSTRUCTION_COPY: Record<Locale, ConstructionCopy> = {
  es: {
    title: "YOU · Construcción",
    description:
      "Proyecto y obra nueva, remodelación, supervisión, mantenimiento, renders y valuación — mismo equipo YOU.",
    hero: {
      titleLines: ["Cada espacio,", "proyectado", "y construido", "para durar."],
      emphasisLineIndex: 1,
      description:
        "Del levantamiento al acabado final. Diseño, construcción, remodelación, supervisión y mantenimiento — todo bajo el mismo equipo de confianza.",
      primaryCta: "Solicitar cotización",
      secondaryCta: "Ver portafolio",
      badgeValue: "+18",
      badgeLabel: "años de trayectoria",
      imageSrc: "/marketing/construction/construction-hero.png",
      imageAlt: "Proyecto de construcción residencial contemporánea en obra",
    },
    services: {
      sectionLabel: "Lo que hacemos",
      title: "Servicios de construcción integral",
      intro:
        "Cubrimos cada etapa del ciclo de vida de tu inmueble. Ya sea que partas de cero o necesites darle nueva vida a un espacio, tenemos el equipo y la experiencia para acompañarte.",
      items: [
        {
          id: "proyecto-construccion",
          title: "Proyecto y construcción",
          body:
            "Desde el levantamiento y anteproyecto hasta la entrega de obra terminada. Desarrollamos proyectos residenciales, comerciales y corporativos con rigor técnico y visión de diseño.",
          tags: ["Levantamiento", "Anteproyecto", "Obra nueva", "Residencial", "Comercial"],
        },
        {
          id: "remodelacion-interiorismo",
          title: "Remodelación e interiorismo",
          body:
            "Transformamos espacios existentes con propuestas de diseño interior, selección de acabados y ejecución de obra. Del concepto al resultado que imaginaste.",
          tags: ["Diseño interior", "Acabados", "Remodelación", "Coworking", "Oficinas"],
        },
        {
          id: "supervision-obra",
          title: "Supervisión de obra",
          body:
            "¿Ya tienes contratista? Te ofrecemos supervisión técnica independiente para asegurar calidad, tiempos y presupuesto en cada etapa del proceso constructivo.",
          tags: ["Control de calidad", "Gestión de obra", "Bitácora", "Tiempos"],
        },
        {
          id: "mantenimiento",
          title: "Mantenimiento",
          body:
            "Mantenimiento preventivo y correctivo para inmuebles en operación. Instalaciones eléctricas, sanitarias e hidráulicas — tu propiedad siempre en óptimas condiciones.",
          tags: ["Preventivo", "Correctivo", "Eléctrico", "Hidráulico", "Sanitario"],
        },
        {
          id: "renders-tours",
          title: "Renders y tours virtuales",
          body:
            "Visualiza tu proyecto antes de construirlo. Generamos renders de alta calidad y recorridos virtuales inmersivos para tomar decisiones con certeza.",
          tags: ["Renderizado", "Tour 3D", "Visualización", "Propuesta"],
        },
        {
          id: "valuacion",
          title: "Valuación de inmuebles",
          body:
            "Determinamos el valor real de tu propiedad con base en condiciones de mercado, estado físico y zona. Esencial para comprar, vender, rentar o invertir.",
          tags: ["Avalúo", "Mercado", "Plusvalía", "Inversión"],
        },
      ],
    },
    process: {
      sectionLabel: "Cómo trabajamos",
      title: "Tu proyecto, paso a paso.",
      intro:
        "Un proceso claro y transparente en cada etapa, para que siempre sepas en dónde estás y hacia dónde vamos.",
      steps: [
        {
          title: "Levantamiento y diagnóstico",
          detail: "Analizamos el espacio, sus condiciones y posibilidades.",
        },
        {
          title: "Propuesta y visualización",
          detail: "Anteproyecto, renders y tour 3D para que veas el resultado antes de iniciar.",
        },
        {
          title: "Cotización y contrato",
          detail: "Presupuesto detallado, cronograma y acuerdo formal sin sorpresas.",
        },
        {
          title: "Ejecución y supervisión",
          detail: "Construcción con reporte de avances y control de calidad permanente.",
        },
        {
          title: "Entrega y seguimiento",
          detail: "Recepción de obra y acompañamiento post-entrega para lo que necesites.",
        },
      ],
    },
    portfolio: {
      sectionLabel: "Proyectos realizados",
      title: "Obras que hablan por nosotros.",
      intro:
        "Cada proyecto es una historia distinta. Aquí algunas de las obras que hemos desarrollado — en construcción, remodelación y espacios corporativos.",
      items: [
        {
          typeLabel: "Residencial · Obra nueva",
          name: "Casa habitación — Bosque Real",
          location: "Huixquilucan, Estado de México",
          imageSrc: "/marketing/construction/portfolio-bosque-real.png",
        },
        {
          typeLabel: "Corporativo · Remodelación",
          name: "Oficinas coworking — Polanco",
          location: "Miguel Hidalgo, CDMX",
          imageSrc: "/marketing/construction/portfolio-coworking-polanco.png",
        },
        {
          typeLabel: "Comercial · Obra nueva",
          name: "Cafetería — Santa Fe",
          location: "Álvaro Obregón, CDMX",
          imageSrc: "/marketing/construction/portfolio-cafe-santa-fe.png",
        },
        {
          typeLabel: "Residencial · Interiorismo",
          name: "Departamento — Lomas",
          location: "Miguel Hidalgo, CDMX",
          imageSrc: "/marketing/construction/portfolio-departamento-lomas.png",
        },
        {
          typeLabel: "Corporativo · Supervisión",
          name: "Torre de oficinas — Interlomas",
          location: "Huixquilucan, Estado de México",
          imageSrc: "/marketing/construction/portfolio-torre-interlomas.png",
        },
      ],
    },
    differentiators: {
      sectionLabel: "Por qué elegirnos",
      title: "Construcción con respaldo inmobiliario.",
      items: [
        {
          title: "Ciclo completo bajo un mismo techo",
          body:
            "Buscamos, valuamos, proyectamos y construimos. YOU Real Estate y YOU Construcción trabajan juntos para que tu patrimonio esté siempre bien resuelto.",
        },
        {
          title: "18 años de trayectoria en el mercado",
          body:
            "Nuestra experiencia en el sector inmobiliario de CDMX nos da una visión única del valor de los espacios y cómo optimizarlos.",
        },
        {
          title: "Transparencia en cada etapa",
          body:
            "Presupuestos detallados, cronogramas reales y comunicación constante. Sin sorpresas en costos ni tiempos de entrega.",
        },
        {
          title: "Visualización antes de construir",
          body: "Renders y tours 3D para que tomes decisiones con certeza, antes de que caiga la primera piedra.",
        },
      ],
      statValue: "100%",
      statCaption: "proyectos entregados en tiempo y forma",
      imageSrc: "/marketing/construction/construction-differentiators.png",
      imageAlt: "Planos arquitectónicos y supervisión técnica de obra",
    },
    closing: {
      title: "¿Siguiente paso?",
      lead: "Cuéntanos tu proyecto o agenda una llamada. Respondemos con claridad y sin compromiso.",
      contactCta: "Ir a contacto",
      portfolioCta: "Ver portafolio",
    },
  },
  en: {
    title: "YOU · Construction",
    description:
      "Design-build, remodeling, site supervision, maintenance, renders, and valuations — one YOU team.",
    hero: {
      titleLines: ["Every space,", "designed", "and built", "to last."],
      emphasisLineIndex: 1,
      description:
        "From site survey to final finishes. Design, construction, remodeling, supervision, and maintenance — one trusted team end to end.",
      primaryCta: "Request a quote",
      secondaryCta: "View portfolio",
      badgeValue: "18+",
      badgeLabel: "years of experience",
      imageSrc: "/marketing/construction/construction-hero.png",
      imageAlt: "Contemporary residential construction project in progress",
    },
    services: {
      sectionLabel: "What we do",
      title: "Full-service construction",
      intro:
        "We cover every stage of your property’s lifecycle. Whether you are starting from scratch or reinventing a space, we have the team and experience to guide you.",
      items: [
        {
          id: "proyecto-construccion",
          title: "Design & construction",
          body:
            "From survey and schematic design through turnkey delivery. Residential, commercial, and corporate projects with technical rigor and design intent.",
          tags: ["Survey", "Schematic design", "Ground-up", "Residential", "Commercial"],
        },
        {
          id: "remodelacion-interiorismo",
          title: "Remodeling & interiors",
          body:
            "We reshape existing spaces with interior concepts, finish selections, and executed work — from idea to the outcome you pictured.",
          tags: ["Interiors", "Finishes", "Renovation", "Coworking", "Offices"],
        },
        {
          id: "supervision-obra",
          title: "Construction supervision",
          body:
            "Already have a contractor? Independent technical oversight to protect quality, schedule, and budget at every stage.",
          tags: ["QA/QC", "Site management", "Logs", "Schedule"],
        },
        {
          id: "mantenimiento",
          title: "Maintenance",
          body:
            "Preventive and corrective care for operating buildings — electrical, plumbing, and sanitary systems kept in top condition.",
          tags: ["Preventive", "Corrective", "Electrical", "Hydraulic", "Plumbing"],
        },
        {
          id: "renders-tours",
          title: "Renders & virtual tours",
          body:
            "See the project before it exists. High-quality renders and immersive walkthroughs so decisions are made with confidence.",
          tags: ["Rendering", "3D tour", "Visualization", "Concept"],
        },
        {
          id: "valuacion",
          title: "Property valuation",
          body:
            "We establish fair market value based on conditions, physical state, and location — essential to buy, sell, lease, or invest.",
          tags: ["Appraisal", "Market", "Appreciation", "Investment"],
        },
      ],
    },
    process: {
      sectionLabel: "How we work",
      title: "Your project, step by step.",
      intro:
        "A clear, transparent process at every stage so you always know where you stand and what comes next.",
      steps: [
        {
          title: "Survey & diagnosis",
          detail: "We assess the space, conditions, and opportunities.",
        },
        {
          title: "Concept & visualization",
          detail: "Schematics, renders, and a 3D tour so you see the outcome before we start.",
        },
        {
          title: "Quotation & contract",
          detail: "Detailed estimate, schedule, and a clear agreement — no surprises.",
        },
        {
          title: "Execution & supervision",
          detail: "Construction with progress reporting and ongoing quality control.",
        },
        {
          title: "Delivery & follow-up",
          detail: "Formal handover and post-delivery support whenever you need it.",
        },
      ],
    },
    portfolio: {
      sectionLabel: "Delivered work",
      title: "Projects that speak for us.",
      intro:
        "Every project is different. Here are some of the builds and renovations we have delivered across residential and corporate spaces.",
      items: [
        {
          typeLabel: "Residential · New build",
          name: "Single-family home — Bosque Real",
          location: "Huixquilucan, State of Mexico",
          imageSrc: "/marketing/construction/portfolio-bosque-real.png",
        },
        {
          typeLabel: "Corporate · Renovation",
          name: "Coworking offices — Polanco",
          location: "Miguel Hidalgo, Mexico City",
          imageSrc: "/marketing/construction/portfolio-coworking-polanco.png",
        },
        {
          typeLabel: "Commercial · New build",
          name: "Café — Santa Fe",
          location: "Álvaro Obregón, Mexico City",
          imageSrc: "/marketing/construction/portfolio-cafe-santa-fe.png",
        },
        {
          typeLabel: "Residential · Interiors",
          name: "Apartment — Lomas",
          location: "Miguel Hidalgo, Mexico City",
          imageSrc: "/marketing/construction/portfolio-departamento-lomas.png",
        },
        {
          typeLabel: "Corporate · Supervision",
          name: "Office tower — Interlomas",
          location: "Huixquilucan, State of Mexico",
          imageSrc: "/marketing/construction/portfolio-torre-interlomas.png",
        },
      ],
    },
    differentiators: {
      sectionLabel: "Why YOU",
      title: "Construction backed by real estate expertise.",
      items: [
        {
          title: "Full lifecycle under one roof",
          body:
            "We search, value, design, and build. YOU Real Estate and YOU Construction work together so your assets stay well handled.",
        },
        {
          title: "18 years in the market",
          body:
            "Our track record in Mexico City real estate gives us a distinctive lens on space, value, and how to optimize both.",
        },
        {
          title: "Transparency at every step",
          body:
            "Detailed budgets, realistic schedules, and steady communication — no surprise costs or arbitrary deadlines.",
        },
        {
          title: "Visualize before breaking ground",
          body: "Renders and 3D tours so decisions are confident long before the first stone.",
        },
      ],
      statValue: "100%",
      statCaption: "projects delivered on scope and schedule",
      imageSrc: "/marketing/construction/construction-differentiators.png",
      imageAlt: "Architectural plans and technical construction oversight",
    },
    closing: {
      title: "What’s next?",
      lead: "Tell us about your project or schedule a call — we reply with clarity and no obligation.",
      contactCta: "Go to contact",
      portfolioCta: "View portfolio",
    },
  },
};
