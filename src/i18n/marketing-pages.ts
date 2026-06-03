import type { Locale } from "@/i18n/types";

/** `/propiedades` — copy localizado; títulos y descripciones siguen el idioma de navegación cuando EasyBroker lo permite. */
export const CATALOG_PAGE_COPY: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    zoneLabel: string;
    filterFeaturesLabel: string;
    filterFeaturesHint: string;
    mapHeading: string;
    mapHint: string;
    mapLoading: string;
    mapEmpty: string;
    mapError: string;
    /** Línea de ubicación en tarjetas del listado. */
    cardLocationLabel: string;
    specsLabel: string;
    backHome: string;
    contactCta: string;
    viewListingCta: string;
    virtualTourCta: string;
    filterHeading: string;
    filterAll: string;
    filterRent: string;
    filterSale: string;
    noResults: string;
    filtersDetailHeading: string;
    filterZoneAll: string;
    filterM2Min: string;
    filterM2Max: string;
    filterBedMin: string;
    filterBedMax: string;
    filterBathMin: string;
    filterBathMax: string;
    filterPriceMin: string;
    filterPriceMax: string;
    filterCurrency: string;
    filterCurrencyMXN: string;
    filterCurrencyUSD: string;
    filterApply: string;
    filterReset: string;
    filtersDetailSubtitle: string;
    /** Tras el número en el chip (ej. «3 filtros activos» / «1 filtro activo»). */
    filterActivePlural: string;
    filterActiveSingular: string;
    filterGroupZone: string;
    filterGroupSize: string;
    filterGroupLayout: string;
    filterGroupPrice: string;
    /** Detalle opcional (m², recámaras, precio…) dentro del panel de filtros. */
    filterMoreOptionsHeading: string;
    /** Sin filtros de listado: "{{count}}" */
    catalogCountAll: string;
    /** Con filtros activos: "{{shown}}" / "{{total}}" */
    catalogCountFiltered: string;
    paginationPrev: string;
    paginationNext: string;
    /** "{{current}}" y "{{pages}}" */
    paginationStatus: string;
    listingBadgeRent: string;
    listingBadgeSale: string;
  }
> = {
  es: {
    title: "Propiedades",
    subtitle: "Portafolio disponible y referencias en zonas premium de CDMX.",
    zoneLabel: "Zona",
    filterFeaturesLabel: "Características",
    filterFeaturesHint: "La propiedad debe incluir todas las características marcadas.",
    mapHeading: "Mapa",
    mapHint: "Marcadores del listado filtrado. Mantén Ctrl y usa la rueda del ratón para acercar o alejar dentro del mapa.",
    mapLoading: "Cargando ubicaciones…",
    mapEmpty: "Ninguna propiedad del listado tiene coordenadas para mostrar.",
    mapError: "No se pudo cargar el mapa. Intenta de nuevo más tarde.",
    cardLocationLabel: "Ubicación",
    specsLabel: "Superficie y distribución",
    backHome: "Volver al inicio",
    contactCta: "Platicar con un asesor",
    viewListingCta: "Ver ficha",
    virtualTourCta: "Tour virtual",
    filterHeading: "Tipo de operación",
    filterAll: "Todas",
    filterRent: "En renta",
    filterSale: "En venta",
    noResults: "No hay propiedades que coincidan con estos filtros.",
    filtersDetailHeading: "Filtros",
    filterZoneAll: "Todas las zonas",
    filterM2Min: "m² mín.",
    filterM2Max: "m² máx.",
    filterBedMin: "Rec. mín.",
    filterBedMax: "Rec. máx.",
    filterBathMin: "Baños mín.",
    filterBathMax: "Baños máx.",
    filterPriceMin: "Precio mín.",
    filterPriceMax: "Precio máx.",
    filterCurrency: "Moneda del precio",
    filterCurrencyMXN: "MXN",
    filterCurrencyUSD: "USD",
    filterApply: "Aplicar filtros",
    filterReset: "Limpiar todo",
    filtersDetailSubtitle: "",
    filterActivePlural: "filtros activos",
    filterActiveSingular: "filtro activo",
    filterGroupZone: "Ubicación",
    filterGroupSize: "Superficie",
    filterGroupLayout: "Recámaras y baños",
    filterGroupPrice: "Precio",
    filterMoreOptionsHeading: "Más opciones",
    catalogCountAll: "{{count}} propiedades",
    catalogCountFiltered: "{{shown}} de {{total}} propiedades",
    paginationPrev: "Anterior",
    paginationNext: "Siguiente",
    paginationStatus: "Página {{current}} de {{pages}}",
    listingBadgeRent: "Renta",
    listingBadgeSale: "Venta",
  },
  en: {
    title: "Properties",
    subtitle: "Available portfolio and references in Mexico City premium corridors.",
    zoneLabel: "Area",
    filterFeaturesLabel: "Features",
    filterFeaturesHint: "The listing must include every feature you select.",
    mapHeading: "Map",
    mapHint: "Markers for the filtered list. Hold Ctrl and scroll to zoom inside the map.",
    mapLoading: "Loading locations…",
    mapEmpty: "No listings in this view have coordinates to display.",
    mapError: "Could not load the map. Please try again later.",
    cardLocationLabel: "Location",
    specsLabel: "Size & layout",
    backHome: "Back to home",
    contactCta: "Talk to an advisor",
    viewListingCta: "View listing",
    virtualTourCta: "Virtual tour",
    filterHeading: "Listing type",
    filterAll: "All",
    filterRent: "For rent",
    filterSale: "For sale",
    noResults: "No listings match these filters.",
    filtersDetailHeading: "Filters",
    filterZoneAll: "All areas",
    filterM2Min: "Min m²",
    filterM2Max: "Max m²",
    filterBedMin: "Min beds",
    filterBedMax: "Max beds",
    filterBathMin: "Min baths",
    filterBathMax: "Max baths",
    filterPriceMin: "Min price",
    filterPriceMax: "Max price",
    filterCurrency: "Price currency",
    filterCurrencyMXN: "MXN",
    filterCurrencyUSD: "USD",
    filterApply: "Apply filters",
    filterReset: "Clear all",
    filtersDetailSubtitle: "",
    filterActivePlural: "active filters",
    filterActiveSingular: "active filter",
    filterGroupZone: "Location",
    filterGroupSize: "Floor area",
    filterGroupLayout: "Beds & baths",
    filterGroupPrice: "Price",
    filterMoreOptionsHeading: "More options",
    catalogCountAll: "{{count}} listings",
    catalogCountFiltered: "{{shown}} of {{total}} listings",
    paginationPrev: "Previous",
    paginationNext: "Next",
    paginationStatus: "Page {{current}} of {{pages}}",
    listingBadgeRent: "Rent",
    listingBadgeSale: "Sale",
  },
};

/** `/propiedades/[slug]` — ficha de una propiedad destacada (merge archivo + seed). */
export const PROPERTY_DETAIL_COPY: Record<
  Locale,
  {
    interestCta: string;
    backCatalog: string;
    descriptionFallback: string;
    virtualTourCta: string;
    detailsHeading: string;
    typeLabel: string;
    neighborhoodLabel: string;
    bedroomsLabel: string;
    bathroomsLabel: string;
    fullBathroomsLabel: string;
    halfBathroomsLabel: string;
    builtLabel: string;
    lotLabel: string;
    gardenLabel: string;
    parkingLabel: string;
    yearLabel: string;
    expensesLabel: string;
    floorsLabel: string;
    floorUnitLabel: string;
    lotDimensionsLabel: string;
    operationsHeading: string;
    operationTypeSale: string;
    operationTypeRental: string;
    operationTypeTemporaryRental: string;
    operationTypeRent: string;
    operationTypeFallback: string;
    operationPeriodMonthly: string;
    operationPeriodDaily: string;
    operationPeriodWeekly: string;
    operationPeriodYearly: string;
    featuresHeading: string;
    featuresUncategorized: string;
    videosHeading: string;
    documentsHeading: string;
    videoOpenLabel: string;
    /** Enlace bajo reproductores embebidos (YouTube / Vimeo). */
    videoOpenNewTab: string;
    videoProviderYoutube: string;
    videoProviderVimeo: string;
    /** Rótulo para enlaces de video no embebibles. */
    videoExternalHeading: string;
    agentHeading: string;
    badgeForeclosure: string;
    locationHeading: string;
    openMaps: string;
    brochureCta: string;
    officeHeading: string;
    contactFormCta: string;
    bookingSectionTitle: string;
    bookingLoading: string;
    bookingSectionHint: string;
    /** Encabezado del paso 1 (días con huecos). */
    bookingPickDay: string;
    /** Encabezado del paso 2 (horas del día elegido). */
    bookingPickTime: string;
    /** Volver a la lista de días (accesible / móvil). */
    bookingChangeDay: string;
    /** Volver al selector de hora desde el paso de datos. */
    bookingChangeTime: string;
    /** Encabezado del bloque día + hora ya elegidos. */
    bookingSummaryHeading: string;
    /** Datos de contacto en el paso final. */
    bookingContactHeading: string;
    /** Notas y aviso legal. */
    bookingAdditionalHeading: string;
    bookingPickSlot: string;
    bookingNameLabel: string;
    bookingEmailLabel: string;
    bookingPhoneLabel: string;
    bookingSubmit: string;
    bookingWorking: string;
    bookingConfirmed: string;
    bookingErrValidation: string;
    bookingErrConflict: string;
    bookingErrServer: string;
    bookingUnavailableNoAdvisor: string;
    bookingUnavailableNoRedis: string;
    bookingUnavailableAdvisorEmail: string;
    bookingUnavailableNoSlots: string;
    bookingTimezoneNote: string;
    /** Cuando la propiedad no tiene asesor en catálogo: el equipo asigna al confirmar. */
    bookingAssignAdvisorNote: string;
    bookingUnavailableNoEncryption: string;
    /** Aviso único: identificación obligatoria (sin opciones ni notas). */
    bookingIdReminder: string;
    bookingDocHeading: string;
    bookingDocLead: string;
    bookingDocIne: string;
    bookingDocAddressProof: string;
    bookingDocIncomeProof: string;
    bookingDocNotesLabel: string;
    bookingDocNotesPlaceholder: string;
    bookingLegalIntro: string;
    bookingLegalTermsLink: string;
    bookingLegalMid: string;
    bookingLegalPrivacyLink: string;
    bookingErrDocsPickOne: string;
    bookingErrLegalAccept: string;
    bookingPendingNotice: string;
  }
> = {
  es: {
    interestCta: "Me interesa",
    backCatalog: "Ver catálogo",
    descriptionFallback:
      "Para más detalle y disponibilidad actual, escríbenos o agenda una visita con un asesor YOU.",
    virtualTourCta: "Tour virtual",
    detailsHeading: "Detalles de la propiedad",
    typeLabel: "Tipo",
    neighborhoodLabel: "Colonia / zona",
    bedroomsLabel: "Recámaras",
    bathroomsLabel: "Baños",
    fullBathroomsLabel: "Baños completos",
    halfBathroomsLabel: "Medios baños",
    builtLabel: "Construcción",
    lotLabel: "Terreno",
    gardenLabel: "Jardín",
    parkingLabel: "Estacionamiento",
    yearLabel: "Año",
    expensesLabel: "Gastos / mantenimiento",
    floorsLabel: "Niveles",
    floorUnitLabel: "Nivel / planta",
    lotDimensionsLabel: "Medidas del terreno · frente × fondo",
    operationsHeading: "Precios y operaciones",
    operationTypeSale: "Venta",
    operationTypeRental: "Renta",
    operationTypeTemporaryRental: "Renta temporal",
    operationTypeRent: "Renta",
    operationTypeFallback: "Operación",
    operationPeriodMonthly: "mensual",
    operationPeriodDaily: "diaria",
    operationPeriodWeekly: "semanal",
    operationPeriodYearly: "anual",
    featuresHeading: "Características",
    featuresUncategorized: "General",
    videosHeading: "Videos",
    documentsHeading: "Documentos",
    videoOpenLabel: "Ver video",
    videoOpenNewTab: "Abrir en nueva pestaña",
    videoProviderYoutube: "YouTube",
    videoProviderVimeo: "Vimeo",
    videoExternalHeading: "Enlace de video",
    agentHeading: "Agente",
    badgeForeclosure: "Remate",
    locationHeading: "Ubicación",
    openMaps: "Ver en Google Maps",
    brochureCta: "Descargar folleto",
    officeHeading: "Oficina YOU",
    contactFormCta: "Formulario de contacto",
    bookingSectionTitle: "Agendar visita",
    bookingLoading: "Cargando horarios disponibles…",
    bookingSectionHint:
      "Elige día y hora; luego indica quién asiste con nombre y correo. La visita queda como solicitud hasta que el equipo la confirme por correo.",
    bookingPickDay: "Días disponibles",
    bookingPickTime: "Hora",
    bookingChangeDay: "Cambiar día",
    bookingChangeTime: "Cambiar hora",
    bookingSummaryHeading: "Tu selección",
    bookingContactHeading: "Quién asiste a la visita",
    bookingAdditionalHeading: "Confirmación",
    bookingPickSlot: "Horarios disponibles",
    bookingNameLabel: "Nombre completo",
    bookingEmailLabel: "Correo electrónico",
    bookingPhoneLabel: "Teléfono opcional",
    bookingSubmit: "Enviar solicitud de visita",
    bookingWorking: "Enviando…",
    bookingConfirmed: "Listo — revisa tu correo para la confirmación.",
    bookingErrValidation: "Revisa nombre y correo electrónico.",
    bookingErrConflict: "Ese horario ya no está disponible. Elige otro.",
    bookingErrServer: "No se pudo agendar. Intenta más tarde o escríbenos por WhatsApp.",
    bookingUnavailableNoAdvisor:
      "La agenda en línea no está activa para esta propiedad. Escríbenos por WhatsApp o el formulario de contacto.",
    bookingUnavailableNoRedis: "La agenda no está disponible temporalmente. Usa WhatsApp o el formulario.",
    bookingUnavailableAdvisorEmail:
      "Falta el correo del asesor en la configuración del equipo. Mientras tanto, contáctanos por WhatsApp.",
    bookingUnavailableNoSlots: "No hay horarios libres en las próximas semanas. Escríbenos para coordinar.",
    bookingTimezoneNote: "Todo en hora de Ciudad de México.",
    bookingAssignAdvisorNote:
      "Esta propiedad aún no tiene asesor fijo en catálogo: al confirmar la visita asignamos a alguien del equipo. Los horarios son cuando hay alguien disponible.",
    bookingUnavailableNoEncryption:
      "La solicitud de visitas no está configurada en el servidor por falta de cifrado de documentación. Contacta al equipo técnico o usa WhatsApp.",
    bookingIdReminder: "El día de la cita deberás traer identificación oficial vigente (INE o pasaporte).",
    bookingDocHeading: "Documentación para la visita",
    bookingDocLead: "Indica qué podrás presentar el día de la cita. Los datos se guardan cifrados y se eliminan automáticamente a los 30 días.",
    bookingDocIne: "Identificación oficial vigente — INE o pasaporte",
    bookingDocAddressProof: "Comprobante de domicilio reciente",
    bookingDocIncomeProof: "Comprobante de ingresos o solvencia según aplique",
    bookingDocNotesLabel: "Notas adicionales opcionales",
    bookingDocNotesPlaceholder: "Ej. vigencias, formato electrónico, personas que asisten…",
    bookingLegalIntro: "He leído y acepto los",
    bookingLegalTermsLink: "términos y condiciones",
    bookingLegalMid: "y el",
    bookingLegalPrivacyLink: "aviso de privacidad",
    bookingErrDocsPickOne: "Selecciona al menos un tipo de documentación que podrás presentar.",
    bookingErrLegalAccept: "Debes aceptar términos y aviso de privacidad para continuar.",
    bookingPendingNotice:
      "Listo, recibimos tu solicitud. Te mandamos un correo cuando confirmemos la visita con fecha y detalles.",
  },
  en: {
    interestCta: "I’m interested",
    backCatalog: "Browse listings",
    descriptionFallback:
      "For availability and full detail, contact us or schedule a visit with a YOU advisor.",
    virtualTourCta: "Virtual tour",
    detailsHeading: "Property details",
    typeLabel: "Type",
    neighborhoodLabel: "Neighborhood",
    bedroomsLabel: "Bedrooms",
    bathroomsLabel: "Bathrooms",
    fullBathroomsLabel: "Full bathrooms",
    halfBathroomsLabel: "Half bathrooms",
    builtLabel: "Built area",
    lotLabel: "Lot size",
    gardenLabel: "Garden",
    parkingLabel: "Parking",
    yearLabel: "Year built",
    expensesLabel: "Expenses / HOA",
    floorsLabel: "Floors",
    floorUnitLabel: "Floor / level",
    lotDimensionsLabel: "Lot dimensions · front × depth",
    operationsHeading: "Pricing & operations",
    operationTypeSale: "Sale",
    operationTypeRental: "Rent",
    operationTypeTemporaryRental: "Short-term rent",
    operationTypeRent: "Rent",
    operationTypeFallback: "Operation",
    operationPeriodMonthly: "monthly",
    operationPeriodDaily: "daily",
    operationPeriodWeekly: "weekly",
    operationPeriodYearly: "yearly",
    featuresHeading: "Features",
    featuresUncategorized: "General",
    videosHeading: "Videos",
    documentsHeading: "Documents",
    videoOpenLabel: "Watch video",
    videoOpenNewTab: "Open in new tab",
    videoProviderYoutube: "YouTube",
    videoProviderVimeo: "Vimeo",
    videoExternalHeading: "Video link",
    agentHeading: "Agent",
    badgeForeclosure: "Foreclosure",
    locationHeading: "Location",
    openMaps: "Open in Google Maps",
    brochureCta: "Download brochure",
    officeHeading: "YOU office",
    contactFormCta: "Contact form",
    bookingSectionTitle: "Schedule a visit",
    bookingLoading: "Loading available times…",
    bookingSectionHint:
      "Pick a day and time, then share who is attending with name and email. Your visit stays a request until we confirm it by email.",
    bookingPickDay: "Available day",
    bookingPickTime: "Time",
    bookingChangeDay: "Change day",
    bookingChangeTime: "Change time",
    bookingSummaryHeading: "Your selection",
    bookingContactHeading: "Who is attending the visit",
    bookingAdditionalHeading: "Confirmation",
    bookingPickSlot: "Available times",
    bookingNameLabel: "Full name",
    bookingEmailLabel: "Email",
    bookingPhoneLabel: "Optional phone",
    bookingSubmit: "Submit visit request",
    bookingWorking: "Sending…",
    bookingConfirmed: "You’re set — check your inbox for confirmation.",
    bookingErrValidation: "Please check your name and email.",
    bookingErrConflict: "That time was just taken. Please pick another slot.",
    bookingErrServer: "We couldn’t complete booking. Try again later or message us on WhatsApp.",
    bookingUnavailableNoAdvisor:
      "Online scheduling isn’t enabled for this listing yet. Reach out via WhatsApp or the contact form.",
    bookingUnavailableNoRedis: "Scheduling is temporarily unavailable. Use WhatsApp or the contact form.",
    bookingUnavailableAdvisorEmail:
      "The advisor email isn’t configured in admin yet for your team. Please use WhatsApp for now.",
    bookingUnavailableNoSlots: "No open slots in the coming weeks. Contact us to coordinate.",
    bookingTimezoneNote: "All times are Mexico City time.",
    bookingAssignAdvisorNote:
      "This listing doesn’t have a fixed advisor in the catalog yet—we’ll assign a team member when your visit is confirmed. Times reflect when someone on the team is free.",
    bookingUnavailableNoEncryption:
      "Visit requests aren’t configured on the server because document encryption is missing. Contact us or use WhatsApp.",
    bookingIdReminder: "On the day of the visit you must bring a valid government-issued photo ID (INE or passport).",
    bookingDocHeading: "Documentation for your visit",
    bookingDocLead: "Tell us what you can bring on the day of the visit. Data is stored encrypted and deleted automatically after 30 days.",
    bookingDocIne: "Government-issued photo ID — INE or passport",
    bookingDocAddressProof: "Recent proof of address",
    bookingDocIncomeProof: "Proof of income or funds if applicable",
    bookingDocNotesLabel: "Optional additional notes",
    bookingDocNotesPlaceholder: "e.g. validity, electronic copies, who attends…",
    bookingLegalIntro: "I have read and accept the",
    bookingLegalTermsLink: "terms & conditions",
    bookingLegalMid: "and the",
    bookingLegalPrivacyLink: "privacy notice",
    bookingErrDocsPickOne: "Select at least one document type you can provide.",
    bookingErrLegalAccept: "Please accept the terms and privacy notice to continue.",
    bookingPendingNotice:
      "Request sent. Your advisor must confirm manually — once confirmed you’ll receive an email with the details.",
  },
};

export function ebOperationTypeLabel(type: string, locale: Locale): string {
  const c = PROPERTY_DETAIL_COPY[locale];
  switch (type) {
    case "sale":
      return c.operationTypeSale;
    case "rental":
      return c.operationTypeRental;
    case "temporary_rental":
      return c.operationTypeTemporaryRental;
    case "rent":
      return c.operationTypeRent;
    default:
      return c.operationTypeFallback;
  }
}

export function ebOperationPeriodNote(period: string | undefined, locale: Locale): string | undefined {
  const raw = period?.trim();
  if (!raw) return undefined;
  const p = raw.toLowerCase();
  const c = PROPERTY_DETAIL_COPY[locale];
  switch (p) {
    case "monthly":
      return c.operationPeriodMonthly;
    case "daily":
      return c.operationPeriodDaily;
    case "weekly":
      return c.operationPeriodWeekly;
    case "yearly":
      return c.operationPeriodYearly;
    default:
      return raw;
  }
}

/** `/administracion` — administración de propiedades (estructura tipo landing operativa; copy YOU). */
export const ADMINISTRACION_PAGE_COPY: Record<
  Locale,
  {
    title: string;
    description: string;
    heroHeading: string;
    heroLead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    suiteHeading: string;
    suiteLead: string;
    pillars: readonly { title: string; body: string }[];
    strengthsHeading: string;
    strengthsLead: string;
    strengths: readonly string[];
    closingHeading: string;
    closingLead: string;
    closingCta: string;
    closingSecondaryCta: string;
  }
> = {
  es: {
    title: "Administración de propiedades",
    description:
      "Operación clara de tu inmueble: arrendamiento, proveedores, reportes y coordinación con el equipo YOU.",
    heroHeading: "Administra tu propiedad con claridad y orden",
    heroLead:
      "Centralizamos la operación cotidiana —inquilinos, mantenimiento, proveedores y comunicación— para que tú tengas visibilidad sin perder el día a día en tareas operativas.",
    ctaPrimary: "Platicar con un asesor",
    ctaSecondary: "Ver alcance del servicio",
    suiteHeading: "Todo lo que necesitas para operar con tranquilidad",
    suiteLead:
      "Un marco de servicios pensado para propietarios e inversionistas en CDMX: coherente con nuestra propuesta de venta, renta y acompañamiento jurídico.",
    pillars: [
      {
        title: "Operación del inmueble",
        body: "Coordinación de rentas, contratos y renovaciones con lenguaje claro y seguimiento por etapas.",
      },
      {
        title: "Inquilinos y ocupación",
        body: "Comunicación ordenada, solicitudes y criterios de atención alineados con tu política como propietario.",
      },
      {
        title: "Mantenimiento y proveedores",
        body: "Gestión de incidentes, proveedores de confianza y priorización para proteger el valor del activo.",
      },
      {
        title: "Reportes y visibilidad",
        body: "Resúmenes periódicos para que sepas qué ocurre en la propiedad sin hundirte en el detalle operativo.",
      },
      {
        title: "Transparencia",
        body: "Decisiones documentadas y trazabilidad de acuerdos relevantes para tu tranquilidad y la de tu familia o sociedad.",
      },
      {
        title: "Conexión con brokeraje",
        body: "Cuando toque rentar de nuevo o vender, el mismo ecosistema YOU evita fricción entre administración y comercialización.",
      },
    ],
    strengthsHeading: "Hecho para una operación inmobiliaria seria",
    strengthsLead: "Por qué muchos propietarios prefieren delegar con un equipo que ya conoce el mercado y la normativa local.",
    strengths: [
      "Un solo interlocutor frente a inquilinos y proveedores críticos.",
      "Criterios alineados con la calidad de portafolio y zonas premium que ya manejamos.",
      "Coordinación con fotografía, tours y portales cuando la propiedad rota en el mercado.",
      "Lenguaje claro: sin promesas vacías; alcances y responsabilidades acordados desde el inicio.",
    ],
    closingHeading: "¿Listo para ordenar la operación de tu inmueble?",
    closingLead:
      "Cuéntanos el tipo de activo, zona y situación actual; te proponemos un siguiente paso concreto —sin compromiso.",
    closingCta: "Ir a contacto",
    closingSecondaryCta: "Nuestra propuesta",
  },
  en: {
    title: "Property management",
    description:
      "Clear day-to-day operations for your asset: leasing, vendors, reporting, and coordination with the YOU team.",
    heroHeading: "Run your property with clarity and control",
    heroLead:
      "We bring structure to the operational load —tenants, maintenance, vendors, and communication— so you keep visibility without living inside every task.",
    ctaPrimary: "Talk to an advisor",
    ctaSecondary: "See what we cover",
    suiteHeading: "Everything you need to operate with confidence",
    suiteLead:
      "A service framework built for owners and investors in Mexico City, consistent with our sale, lease, and legal support approach.",
    pillars: [
      {
        title: "Property operations",
        body: "Coordination of rent, agreements, and renewals with plain language and stage-by-stage follow-up.",
      },
      {
        title: "Tenants & occupancy",
        body: "Orderly communication, requests, and service standards aligned with your policy as the owner.",
      },
      {
        title: "Maintenance & vendors",
        body: "Incident handling, trusted vendors, and prioritization to protect long-term asset value.",
      },
      {
        title: "Reporting & visibility",
        body: "Periodic summaries so you know what is happening without drowning in operational detail.",
      },
      {
        title: "Transparency",
        body: "Documented decisions and traceability on material agreements for you, your family, or your entity.",
      },
      {
        title: "Brokerage alignment",
        body: "When it is time to re-lease or sell, the same YOU ecosystem reduces friction between management and marketing.",
      },
    ],
    strengthsHeading: "Built for serious real estate operations",
    strengthsLead: "Why owners delegate to a team that already understands the market and local practice.",
    strengths: [
      "A single point of contact for tenants and critical vendors.",
      "Standards aligned with the portfolio quality and premium corridors we already serve.",
      "Coordination with photography, tours, and portals when the asset returns to market.",
      "Plain-language scope: responsibilities and boundaries agreed up front.",
    ],
    closingHeading: "Ready to bring order to your property operations?",
    closingLead:
      "Share the asset type, area, and current situation; we will suggest a concrete next step —no obligation.",
    closingCta: "Go to contact",
    closingSecondaryCta: "Our approach",
  },
};

/** `/brokeraje` — intermediación de compraventa y arrendamiento (estándar institucional; copy YOU). */
export const BROKERAGE_PAGE_COPY: Record<
  Locale,
  {
    title: string;
    description: string;
    heroHeading: string;
    heroLead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scopeHeading: string;
    scopeLead: string;
    pillars: readonly { title: string; body: string }[];
    processHeading: string;
    processLead: string;
    steps: readonly { title: string; body: string }[];
    strengthsHeading: string;
    strengthsLead: string;
    strengths: readonly string[];
    closingHeading: string;
    closingLead: string;
    closingCta: string;
    closingSecondaryCta: string;
  }
> = {
  es: {
    title: "Brokeraje inmobiliario",
    description:
      "Intermediación de compraventa y arrendamiento de inmuebles premium en CDMX: estrategia de precio, comercialización, negociación y respaldo jurídico.",
    heroHeading: "Brokeraje con representación profesional",
    heroLead:
      "Intermediamos compraventa y arrendamiento de inmuebles premium en CDMX defendiendo un solo interés: el tuyo. Estrategia de precio, comercialización y negociación con método, discreción y respaldo jurídico.",
    ctaPrimary: "Platicar con un asesor",
    ctaSecondary: "Ver cómo trabajamos",
    scopeHeading: "Un mandato claro, ejecutado con estándar institucional",
    scopeLead:
      "Ya sea que vendas, compres, rentes o busques rentar, asumimos el encargo con responsabilidades definidas, comunicación ordenada y rendición de cuentas en cada etapa.",
    pillars: [
      {
        title: "Representación del propietario",
        body: "Sacamos tu inmueble al mercado con estrategia de precio, posicionamiento y filtrado de prospectos para cerrar en el mejor tiempo y condiciones.",
      },
      {
        title: "Representación del comprador",
        body: "Buscamos, comparamos y negociamos por ti; te acercamos opciones alineadas a tu tesis de inversión y a tu presupuesto.",
      },
      {
        title: "Arrendamiento",
        body: "Renta residencial y corporativa con investigación de inquilinos, contratos sólidos y resguardo del valor del activo.",
      },
      {
        title: "Valuación y análisis de mercado",
        body: "Definimos precio con comparables reales, absorción de la zona y lectura del momento de mercado; no con suposiciones.",
      },
      {
        title: "Negociación y due diligence",
        body: "Conducimos ofertas, contraofertas y revisión documental para que el acuerdo sea firme y libre de sorpresas.",
      },
      {
        title: "Cierre y postventa",
        body: "Coordinamos notaría, condiciones y entrega; te acompañamos hasta después de la firma.",
      },
    ],
    processHeading: "Cómo trabajamos un encargo de brokeraje",
    processLead: "Un proceso transparente, por etapas, donde sabes qué sigue y por qué.",
    steps: [
      {
        title: "Diagnóstico y valuación",
        body: "Visitamos el inmueble, analizamos comparables y acordamos un precio y una estrategia realistas para tus objetivos.",
      },
      {
        title: "Estrategia de comercialización",
        body: "Fotografía profesional, recorridos virtuales, ficha técnica y difusión en portales y nuestra red; cada inmueble sale al mercado listo para competir.",
      },
      {
        title: "Calificación de prospectos",
        body: "Filtramos interesados, validamos capacidad y acompañamos visitas; te llegan oportunidades reales, no ruido.",
      },
      {
        title: "Negociación y formalización",
        body: "Gestionamos ofertas con criterio, revisamos la documentación y blindamos el acuerdo con asesoría jurídica.",
      },
      {
        title: "Cierre y seguimiento",
        body: "Coordinamos la firma y la entrega, y mantenemos el vínculo para futuras operaciones de tu portafolio.",
      },
    ],
    strengthsHeading: "Por qué confiar tu operación a YOU",
    strengthsLead: "El criterio de una institución inmobiliaria seria, aplicado a cada mandato.",
    strengths: [
      "Representación con un solo interés: defendemos a quien nos da el encargo, sin conflictos ocultos.",
      "Conocimiento real de zonas premium de CDMX: precios, absorción y perfil de demanda.",
      "Confidencialidad y trato discreto en operaciones de alto valor.",
      "Respaldo jurídico y documental para que el acuerdo se sostenga después de la firma.",
      "Comunicación clara y rendición de cuentas: sin promesas vacías ni precios inflados para ganar el encargo.",
    ],
    closingHeading: "¿Tienes una propiedad o una decisión de inversión en puerta?",
    closingLead:
      "Cuéntanos el inmueble, la zona y tu objetivo; te proponemos una estrategia concreta de brokeraje —sin compromiso.",
    closingCta: "Ir a contacto",
    closingSecondaryCta: "Ver propiedades",
  },
  en: {
    title: "Real estate brokerage",
    description:
      "Sale and lease intermediation for premium Mexico City real estate: pricing strategy, marketing, negotiation, and legal support.",
    heroHeading: "Brokerage with professional representation",
    heroLead:
      "We broker the sale and lease of premium Mexico City real estate defending one interest only: yours. Pricing strategy, marketing, and negotiation delivered with method, discretion, and legal backing.",
    ctaPrimary: "Talk to an advisor",
    ctaSecondary: "See how we work",
    scopeHeading: "A clear mandate, executed to an institutional standard",
    scopeLead:
      "Whether you are selling, buying, leasing, or looking to lease, we take on the mandate with defined responsibilities, orderly communication, and accountability at every stage.",
    pillars: [
      {
        title: "Seller representation",
        body: "We bring your property to market with pricing strategy, positioning, and prospect screening to close on the best terms and timeline.",
      },
      {
        title: "Buyer representation",
        body: "We search, compare, and negotiate on your behalf, surfacing options aligned with your investment thesis and budget.",
      },
      {
        title: "Leasing",
        body: "Residential and corporate leasing with tenant screening, sound agreements, and protection of asset value.",
      },
      {
        title: "Valuation & market analysis",
        body: "We set price with real comparables, area absorption, and a read of market timing—not guesswork.",
      },
      {
        title: "Negotiation & due diligence",
        body: "We run offers, counteroffers, and document review so the agreement is firm and free of surprises.",
      },
      {
        title: "Closing & after-sale",
        body: "We coordinate notary, conditions, and handover, staying with you well past signing.",
      },
    ],
    processHeading: "How we run a brokerage mandate",
    processLead: "A transparent, stage-by-stage process where you always know what comes next and why.",
    steps: [
      {
        title: "Diagnosis & valuation",
        body: "We visit the property, analyze comparables, and agree on a realistic price and strategy for your goals.",
      },
      {
        title: "Marketing strategy",
        body: "Professional photography, virtual tours, a technical sheet, and distribution across portals and our network—every property goes to market ready to compete.",
      },
      {
        title: "Prospect qualification",
        body: "We screen interest, validate capacity, and host visits, so you receive real opportunities, not noise.",
      },
      {
        title: "Negotiation & formalization",
        body: "We manage offers with judgment, review documentation, and secure the deal with legal support.",
      },
      {
        title: "Closing & follow-up",
        body: "We coordinate signing and handover, and keep the relationship for future operations across your portfolio.",
      },
    ],
    strengthsHeading: "Why entrust your operation to YOU",
    strengthsLead: "The judgment of a serious real estate institution, applied to every mandate.",
    strengths: [
      "Single-interest representation: we defend whoever gives us the mandate, with no hidden conflicts.",
      "Real knowledge of Mexico City's premium corridors: pricing, absorption, and demand profile.",
      "Confidentiality and discretion in high-value transactions.",
      "Legal and documentary backing so the agreement holds up after signing.",
      "Clear communication and accountability: no empty promises or inflated prices to win the mandate.",
    ],
    closingHeading: "Have a property or an investment decision on the horizon?",
    closingLead:
      "Tell us the property, the area, and your objective; we will propose a concrete brokerage strategy —no obligation.",
    closingCta: "Go to contact",
    closingSecondaryCta: "View properties",
  },
};

/** `/nuestra-propuesta` — propuesta para propietarios / arrendadores. */
export const PROPOSAL_PAGE_COPY: Record<
  Locale,
  {
    title: string;
    lead: string;
    bullets: readonly string[];
    officesNote: string;
    contactCta: string;
    catalogCta: string;
  }
> = {
  es: {
    title: "Nuestra propuesta",
    lead:
      "Sabemos lo desafiante que puede ser vender o rentar una propiedad; por ello queremos hacer el proceso mucho más sencillo y seguro para ti.",
    bullets: [
      "Te ayudamos a fijar un costo competitivo para el mercado inmobiliario.",
      "Resolvemos todas tus dudas respecto al proceso de venta o renta.",
      "Captura de recorridos virtuales: acercamos a más clientes potenciales sin salir de casa.",
      "Fotografía profesional: ayudamos a que tu propiedad destaque entre los anuncios.",
      "Brindamos asesoría jurídica gratuita para una decisión informada.",
      "Promocionamos tu propiedad en los más importantes portales web inmobiliarios.",
    ],
    officesNote:
      "Si buscas oficinas para tu equipo, también te acompañamos en las zonas corporativas más solicitadas.",
    contactCta: "Habla con nosotros",
    catalogCta: "Ver propiedades",
  },
  en: {
    title: "Our approach",
    lead:
      "We know how challenging selling or leasing can be; we make the process simpler and safer for you.",
    bullets: [
      "We help you price competitively for the market.",
      "We answer every question about the sale or lease process.",
      "Virtual tours: reach more qualified prospects without unnecessary visits.",
      "Professional photography so your listing wins attention.",
      "Complimentary legal orientation for informed decisions.",
      "We promote your property on leading real estate portals.",
    ],
    officesNote:
      "Looking for office space? We also cover the city’s top corporate districts.",
    contactCta: "Talk to us",
    catalogCta: "View properties",
  },
};

/** Shared labels for the contact form (`/` contact section and `/contacto`). */
export const CONTACT_FORM_COPY: Record<
  Locale,
  {
    sectionTitle: string;
    sectionSubtitle: string;
    name: string;
    email: string;
    phone: string;
    topic: string;
    topicPlaceholder: string;
    topics: { value: string; label: string }[];
    message: string;
    submit: string;
    sending: string;
    success: string;
    errorValidation: string;
    errorNoConfig: string;
    errorSend: string;
    honeypotLabel: string;
  }
> = {
  es: {
    sectionTitle: "Contacto",
    sectionSubtitle: "Cuéntanos qué necesitas; un asesor te responderá pronto.",
    name: "Nombre",
    email: "Correo electrónico",
    phone: "Teléfono opcional",
    topic: "Motivo",
    topicPlaceholder: "Selecciona una opción",
    topics: [
      { value: "general", label: "Consulta general" },
      { value: "visita", label: "Agendar visita" },
      { value: "vender-rentar", label: "Quiero vender o rentar mi propiedad" },
      { value: "oficinas", label: "Busco oficina" },
      { value: "descargables", label: "Material descargable" },
    ],
    message: "Mensaje",
    submit: "Enviar",
    sending: "Enviando…",
    success: "Gracias. Hemos recibido tu mensaje y te contactaremos pronto.",
    errorValidation: "Completa nombre, correo y mensaje.",
    errorNoConfig:
      "El formulario aún no envía correo. Llámanos al 55-92-21-73-28 o escríbenos por redes sociales.",
    errorSend: "No pudimos enviar tu mensaje. Vuelve a intentarlo o contáctanos por teléfono.",
    honeypotLabel: "Empresa",
  },
  en: {
    sectionTitle: "Contact",
    sectionSubtitle: "Tell us what you need; an advisor will reply shortly.",
    name: "Name",
    email: "Email",
    phone: "Optional phone",
    topic: "Topic",
    topicPlaceholder: "Choose one",
    topics: [
      { value: "general", label: "General inquiry" },
      { value: "visita", label: "Schedule a viewing" },
      { value: "vender-rentar", label: "I want to sell or lease my property" },
      { value: "oficinas", label: "Office search" },
      { value: "descargables", label: "Downloadable materials" },
    ],
    message: "Message",
    submit: "Send",
    sending: "Sending…",
    success: "Thank you. We received your message and will get back to you soon.",
    errorValidation: "Please fill in name, email, and message.",
    errorNoConfig:
      "Email delivery is not configured yet. Call 55-92-21-73-28 or reach us on social media.",
    errorSend: "We could not send your message. Try again or call us.",
    honeypotLabel: "Company",
  },
};

