import type { Locale } from "@/i18n/types";

/** Navegación — enlace simple o grupo con subenlaces (p. ej. Real Estate). */
export interface NavItem {
  label: string;
  href?: string;
  children?: readonly NavItem[];
  /** Desktop: subenlaces en columna (p. ej. Nosotros). */
  dropdownStackLinks?: boolean;
}

/** Hitos de la historia en «Nosotros» (timeline visual). */
export interface AboutHistoryMilestone {
  year: string;
  headline: string;
  detail: string;
}

/** UI copy dictionary for the full home experience. */
export interface HomeCopy {
  hero: {
    /** Mensajes rotativos del ticker (enlace a catálogo). */
    tickerPromoLines: readonly string[];
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageBadge: string;
  };
  modal: {
    title: string;
    message: string;
    close: string;
    closeA11y: string;
  };
  about: {
    title: string;
    tagline: string;
    intro: readonly string[];
    historyTitle: string;
    /** Párrafo bajo el título de historia (contexto antes del timeline). */
    historyIntro: string;
    historyMilestones: readonly AboutHistoryMilestone[];
    teamTitle: string;
    clientsTitle: string;
    clientsSubtitle: string;
  };
  zones: {
    title: string;
  };
  /** Mapa del catálogo en inicio (debajo del hero). */
  landingMap: {
    title: string;
  };
  featured: {
    title: string;
    subtitle: string;
    visitCta: string;
    catalogCta: string;
    /** Primary button on featured cards → internal `/propiedades/[slug]`. */
    detailCta: string;
    /** CTA tour externo cuando hay `tourUrl`. */
    virtualTourCta: string;
    carouselPrevAria: string;
    carouselNextAria: string;
    /** Dot buttons: slide index 1-based */
    carouselGoToAria: string;
    carouselCenterAria: string;
    carouselTapToCenter: string;
  };
  virtualTours: {
    title: string;
    description: string;
    cta: string;
  };
  /** Logos de aliados en el landing (SVG en public; suitable.mx, angula.com). */
  strategicAllies: {
    title: string;
    subtitle: string;
    suitableAlt: string;
    angulaAlt: string;
  };
  owner: {
    title: string;
    cta: string;
  };
  /** Línea constructora (misma marca; espacio propio en el landing). */
  builder: {
    kicker: string;
    title: string;
    body: string;
    statusBadge: string;
  };
  offices: {
    imageLabel: string;
    title: string;
    description: string;
    supportText: string;
    cta: string;
    /** Ilustración / foto (`/public/...` o URL). */
    imageSrc?: string;
  };
  downloadables: {
    title: string;
    description: string;
    /** Botón cuando hay `fileUrl` en el ítem. */
    downloadFileCta: string;
    /** Texto cuando el ítem aún no tiene archivo. */
    noFileHint: string;
  };
  footer: {
    tagline: string;
    phoneLabel: string;
    copyright: string;
    proposalLinkLabel: string;
    termsLinkLabel: string;
    privacyLinkLabel: string;
  };
}

/** Marketing navigation — hashes resolved against localized home (`/` vs `/?lang=en`). */
export function localeQuery(locale: Locale): "" | "?lang=en" {
  return locale === "en" ? "?lang=en" : "";
}

/** Root URL including locale query when English is selected. */
export function homePath(locale: Locale): string {
  return locale === "en" ? "/?lang=en" : "/";
}

export function marketingNav(locale: Locale): NavItem[] {
  const q = localeQuery(locale);
  const es = locale === "es";
  return [
    {
      label: es ? "Nosotros" : "About",
      dropdownStackLinks: true,
      children: [
        { href: `/nosotros${q}`, label: es ? "Nosotros" : "About us" },
        { href: `/nuestra-propuesta${q}`, label: es ? "Nuestra propuesta" : "Our proposal" },
      ],
    },
    {
      label: es ? "Servicios" : "Services",
      children: [
        {
          label: "Real Estate",
          children: [
            { href: `/propiedades${q}`, label: es ? "Propiedades" : "Properties" },
            { href: `/administracion${q}`, label: es ? "Administración" : "Property management" },
            { href: `/brokeraje${q}`, label: es ? "Brokeraje" : "Brokerage" },
          ],
        },
        {
          label: es ? "Construcción" : "Construction",
          children: [
            { href: `/construccion${q}#construccion-hero`, label: es ? "Presentación" : "Overview" },
            { href: `/construccion${q}#proyecto-construccion`, label: es ? "Proyecto y construcción" : "Design & construction" },
            {
              href: `/construccion${q}#remodelacion-interiorismo`,
              label: es ? "Remodelación e interiorismo" : "Remodeling & interiors",
            },
            { href: `/construccion${q}#supervision-obra`, label: es ? "Supervisión de obra" : "Construction supervision" },
            { href: `/construccion${q}#mantenimiento`, label: es ? "Mantenimiento" : "Maintenance" },
            { href: `/construccion${q}#renders-tours`, label: es ? "Renders y tours virtuales" : "Renders & virtual tours" },
            { href: `/construccion${q}#valuacion`, label: es ? "Valuación de inmuebles" : "Property valuation" },
          ],
        },
      ],
    },
    { href: `/contacto${q}`, label: es ? "Contacto" : "Contact" },
  ];
}

/** Enlaces planos para pie (submenús y grupos anidados como filas independientes). */
export function flattenNavItems(navItems: readonly NavItem[]): { href: string; label: string }[] {
  const out: { href: string; label: string }[] = [];
  function walk(items: readonly NavItem[]) {
    for (const item of items) {
      if (item.href) out.push({ href: item.href, label: item.label });
      if (item.children?.length) walk(item.children);
    }
  }
  walk(navItems);
  return out;
}

/** Pie de página: un solo enlace a `/construccion` en lugar de una fila por cada ancla del menú. */
export function flattenNavItemsForFooter(navItems: readonly NavItem[], locale: Locale): { href: string; label: string }[] {
  const flat = flattenNavItems(navItems);
  const q = localeQuery(locale);
  const constrHref = `/construccion${q}`;
  let addedConstr = false;
  const out: { href: string; label: string }[] = [];
  for (const item of flat) {
    const base = item.href.replace(/#.*$/, "");
    if (base === constrHref) {
      if (!addedConstr) {
        addedConstr = true;
        out.push({ href: constrHref, label: locale === "es" ? "Construcción" : "Construction" });
      }
      continue;
    }
    out.push(item);
  }
  return out;
}

export const HOME_COPY: Record<Locale, HomeCopy> = {
  es: {
    hero: {
      tickerPromoLines: ["¿Buscas alojamiento en México?", "¿Buscas tu próxima inversión inmobiliaria en México?"],
      title: "Encuentra el lugar perfecto para ti",
      subtitle: "Servicio profesional inmobiliario con sentido humano",
      primaryCta: "Ver propiedades",
      secondaryCta: "Contáctanos",
      imageBadge: "Venta y renta · CDMX",
    },
    modal: {
      title: "Sitio en desarrollo",
      message:
        "Estamos migrando YOU Soluciones Inmobiliarias a una nueva experiencia. Gracias por tu paciencia mientras terminamos los últimos detalles.",
      close: "Entendido",
      closeA11y: "Cerrar aviso",
    },
    about: {
      title: "Sobre nosotros",
      tagline: "Redefinir el sector inmobiliario",
      intro: [
        "Con la experiencia de asesorar y acompañar a nuestros clientes durante los últimos 18 años, en YOU nos hemos empeñado en hacer tu experiencia lo más segura y eficiente posible.",
        "Nuestra principal misión: cuidar tu patrimonio y el de los tuyos.",
      ],
      historyTitle: "La historia",
      historyIntro:
        "Un recorrido breve por lo que nos impulsa: trayectoria, nacimiento de la marca y cómo trabajamos contigo hoy.",
      historyMilestones: [
        {
          year: "Trayectoria",
          headline: "Raíces en el sector",
          detail:
            "Casi dos décadas acompañando operaciones en la Ciudad de México: negociación, análisis y relaciones de confianza que perduran.",
        },
        {
          year: "2019",
          headline: "Nace YOU Soluciones Inmobiliarias",
          detail:
            "Formalizamos un modelo propio para llevar nuestro servicio a más clientes, con procesos claros y un equipo cercano en venta, renta y búsqueda de espacios.",
        },
        {
          year: "Hoy",
          headline: "Tecnología y rigor",
          detail:
            "Tours virtuales, información de mercado y red legal aliada para que cada paso sea transparente y seguro.",
        },
        {
          year: "Compromiso",
          headline: "Somos tu equipo",
          detail:
            "Tu patrimonio y el de los tuyos van primero: asesoría humana y responsable — somos tus aliados, somos YOU.",
        },
      ],
      teamTitle: "Nuestro equipo",
      clientsTitle: "Clientes",
      clientsSubtitle: "Estamos para acompañarte; agenda una llamada o contáctanos cuando lo necesites.",
    },
    zones: {
      title:
        "Encuentra el inmueble que estás buscando en las zonas de mayor plusvalía de la ciudad.",
    },
    landingMap: {
      title: "Nuestras propiedades",
    },
    featured: {
      title: "Propiedades destacadas",
      subtitle: "",
      visitCta: "Agenda una visita",
      catalogCta: "Catálogo completo",
      detailCta: "Ver propiedad",
      virtualTourCta: "Tour virtual",
      carouselPrevAria: "Propiedad anterior",
      carouselNextAria: "Propiedad siguiente",
      carouselGoToAria: "Ir a la propiedad {{n}}",
      carouselCenterAria: "Centrar esta propiedad",
      carouselTapToCenter: "Toca para centrar",
    },
    virtualTours: {
      title: "Descubre nuestras experiencias 3D",
      description:
        "Recorridos virtuales para conocer propiedades con mayor detalle antes de visitarlas.",
      cta: "Ver tours virtuales",
    },
    strategicAllies: {
      title: "Aliados estratégicos",
      subtitle: "Colaboramos con equipos especializados para ampliar el valor que te ofrecemos.",
      suitableAlt: "Suitable — suitable.mx",
      angulaAlt: "Angula — angula.com",
    },
    owner: {
      title: "¿Quieres vender o rentar tu propiedad?",
      cta: "Da clic aquí",
    },
    builder: {
      kicker: "Línea constructora",
      title: "YOU Constructora",
      body: "Este espacio está en preparación. Muy pronto compartiremos desarrollos y obra ligados a la misma filosofía YOU.",
      statusBadge: "En proceso",
    },
    offices: {
      imageLabel: "Ilustración / foto oficinas",
      imageSrc: "/marketing/offices-building.png",
      title: "¿Estás buscando OFICINA?",
      description:
        "Te ayudamos a encontrar el lugar perfecto para ti y tus colaboradores.",
      supportText:
        "Tenemos presencia en las zonas corporativas más solicitadas de la ciudad.",
      cta: "Busquemos tu nueva oficina",
    },
    downloadables: {
      title: "Descargables",
      description: "Folletos, fichas técnicas y material comercial para descarga directa.",
      downloadFileCta: "Descargar",
      noFileHint: "Archivo próximamente.",
    },
    footer: {
      tagline: "Empieza a escribir una nueva historia con nosotros.",
      phoneLabel: "Tel.",
      copyright: "Todos los derechos reservados.",
      proposalLinkLabel: "Nuestra propuesta",
      termsLinkLabel: "Términos y condiciones",
      privacyLinkLabel: "Aviso de privacidad",
    },
  },
  en: {
    hero: {
      tickerPromoLines: [
        "Looking for accommodation in Mexico?",
        "Looking for your next real estate investment in Mexico?",
      ],
      title: "Find the perfect spot for YOU",
      subtitle: "Professional real estate service with a human approach",
      primaryCta: "View properties",
      secondaryCta: "Contact us",
      imageBadge: "Sales and rentals · Mexico City",
    },
    modal: {
      title: "Site in progress",
      message:
        "We are migrating YOU Soluciones Inmobiliarias to a new experience. Thank you for your patience while we finish the final touches.",
      close: "Got it",
      closeA11y: "Close notice",
    },
    about: {
      title: "About us",
      tagline: "Redefining real estate",
      intro: [
        "Drawing on more than 18 years advising and guiding clients, at YOU we strive to make your experience as safe and efficient as possible.",
        "Our core mission: protecting your assets and those of your family.",
      ],
      historyTitle: "Our story",
      historyIntro:
        "A quick look at what drives us: our path, how the YOU brand took shape, and how we work with you today.",
      historyMilestones: [
        {
          year: "Foundation",
          headline: "Deep roots in real estate",
          detail:
            "Nearly two decades supporting transactions in Mexico City: negotiation, diligence, and relationships built to last.",
        },
        {
          year: "2019",
          headline: "YOU Soluciones Inmobiliarias is born",
          detail:
            "We shaped our own model to serve more clients with clearer processes and a close-knit team for sales, leases, and finding the right space.",
        },
        {
          year: "Today",
          headline: "Technology and rigor",
          detail:
            "Virtual tours, market insight, and trusted legal partners so every step stays transparent and secure.",
        },
        {
          year: "Promise",
          headline: "We are your team",
          detail:
            "Your assets and your family come first — human, accountable guidance. We are your allies, we are YOU.",
        },
      ],
      teamTitle: "Our team",
      clientsTitle: "Clients",
      clientsSubtitle: "We are here to guide you — schedule a call or write to us anytime.",
    },
    zones: {
      title:
        "Find the property you are looking for in the highest-value areas of the city.",
    },
    landingMap: {
      title: "Our properties",
    },
    featured: {
      title: "Featured properties",
      subtitle: "",
      visitCta: "Schedule a visit",
      catalogCta: "Full catalog",
      detailCta: "View listing",
      virtualTourCta: "Virtual tour",
      carouselPrevAria: "Previous listing",
      carouselNextAria: "Next listing",
      carouselGoToAria: "Go to listing {{n}}",
      carouselCenterAria: "Center this listing",
      carouselTapToCenter: "Tap to center",
    },
    virtualTours: {
      title: "Discover our 3D experiences",
      description:
        "Virtual walkthroughs to explore properties in greater detail before your visit.",
      cta: "View virtual tours",
    },
    strategicAllies: {
      title: "Strategic allies",
      subtitle: "We partner with specialized teams to extend the value we bring to you.",
      suitableAlt: "Suitable — suitable.mx",
      angulaAlt: "Angula — angula.com",
    },
    owner: {
      title: "Do you want to sell or rent your property?",
      cta: "Click here",
    },
    builder: {
      kicker: "Construction line",
      title: "YOU Constructora",
      body: "This space is getting ready. Soon we'll share developments and construction aligned with the same YOU philosophy.",
      statusBadge: "In progress",
    },
    offices: {
      imageLabel: "Office photo placeholder",
      imageSrc: "/marketing/offices-building.png",
      title: "Looking for an OFFICE?",
      description: "We help you find the perfect place for you and your team.",
      supportText:
        "We cover the city's most in-demand corporate districts.",
      cta: "Let's find your next office",
    },
    downloadables: {
      title: "Downloadables",
      description: "Brochures, data sheets, and commercial assets available for direct download.",
      downloadFileCta: "Download",
      noFileHint: "File coming soon.",
    },
    footer: {
      tagline: "Start writing a new story with us.",
      phoneLabel: "Phone",
      copyright: "All rights reserved.",
      proposalLinkLabel: "Our proposal",
      termsLinkLabel: "Terms & conditions",
      privacyLinkLabel: "Privacy notice",
    },
  },
};

/**
 * Resuelve locale: `lang=en` en query tiene prioridad; si no, cookie (`en` / `es`);
 * por defecto español.
 */
export function resolveLocale(lang?: string, cookieLocale?: string | null): Locale {
  const q = lang?.trim();
  if (q === "en") return "en";
  if (q === "es") return "es";
  const c = cookieLocale?.trim();
  if (c === "en") return "en";
  if (c === "es") return "es";
  return "es";
}
