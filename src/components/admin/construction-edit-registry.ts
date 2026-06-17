export type ConstructionEditField = {
  path: string;
  label: string;
  multiline?: boolean;
  lines?: boolean;
  number?: boolean;
};

export type ConstructionSectionEditMeta = {
  title: string;
  fields: ConstructionEditField[];
};

function serviceItemFields(count: number): ConstructionEditField[] {
  const out: ConstructionEditField[] = [];
  for (let i = 0; i < count; i++) {
    const n = i + 1;
    out.push(
      { path: `services.items.${i}.title`, label: `Servicio ${n} · título` },
      { path: `services.items.${i}.body`, label: `Servicio ${n} · detalle (reverso tarjeta)`, multiline: true },
      { path: `services.items.${i}.tags`, label: `Servicio ${n} · etiquetas (una por línea)`, lines: true },
    );
  }
  return out;
}

function processStepFields(count: number): ConstructionEditField[] {
  const out: ConstructionEditField[] = [];
  for (let i = 0; i < count; i++) {
    const n = i + 1;
    out.push(
      { path: `process.steps.${i}.title`, label: `Paso ${n} · título` },
      { path: `process.steps.${i}.detail`, label: `Paso ${n} · texto`, multiline: true },
    );
  }
  return out;
}

function portfolioItemFields(count: number): ConstructionEditField[] {
  const out: ConstructionEditField[] = [];
  for (let i = 0; i < count; i++) {
    const n = i + 1;
    out.push(
      { path: `portfolio.items.${i}.typeLabel`, label: `Proyecto ${n} · tipo` },
      { path: `portfolio.items.${i}.name`, label: `Proyecto ${n} · nombre` },
      { path: `portfolio.items.${i}.location`, label: `Proyecto ${n} · ubicación` },
      { path: `portfolio.items.${i}.imageSrc`, label: `Proyecto ${n} · imagen (/public/…)` },
    );
  }
  return out;
}

function diffItemFields(count: number): ConstructionEditField[] {
  const out: ConstructionEditField[] = [];
  for (let i = 0; i < count; i++) {
    const n = i + 1;
    out.push(
      { path: `differentiators.items.${i}.title`, label: `Diferenciador ${n} · título` },
      { path: `differentiators.items.${i}.body`, label: `Diferenciador ${n} · texto`, multiline: true },
    );
  }
  return out;
}

/** Claves = `sectionId` en `EditableSection` de `/construccion`. */
export const CONSTRUCTION_SECTION_EDIT_META: Record<string, ConstructionSectionEditMeta> = {
  constructionHero: {
    title: "Construcción · Hero",
    fields: [
      { path: "title", label: "Título ( pestaña / SEO )" },
      { path: "description", label: "Meta descripción" },
      { path: "hero.titleLines", label: "Título · líneas (una por línea; cursiva = índice siguiente)", lines: true },
      { path: "hero.emphasisLineIndex", label: "Índice de línea en cursiva (0 = primera)", number: true },
      { path: "hero.description", label: "Párrafo bajo el título", multiline: true },
      { path: "hero.primaryCta", label: "Botón principal (texto)" },
      { path: "hero.secondaryCta", label: "Botón secundario (texto)" },
      { path: "hero.badgeValue", label: "Badge · valor (ej. +18)" },
      { path: "hero.badgeLabel", label: "Badge · leyenda" },
      { path: "hero.imageSrc", label: "Imagen hero (/public/…)" },
      { path: "hero.imageAlt", label: "Imagen hero · texto alternativo" },
    ],
  },
  constructionServices: {
    title: "Construcción · Servicios",
    fields: [
      { path: "services.sectionLabel", label: "Rótulo de sección" },
      { path: "services.title", label: "Título de sección" },
      { path: "services.intro", label: "Introducción", multiline: true },
      ...serviceItemFields(6),
    ],
  },
  constructionProcess: {
    title: "Construcción · Proceso",
    fields: [
      { path: "process.sectionLabel", label: "Rótulo de sección" },
      { path: "process.title", label: "Título" },
      { path: "process.intro", label: "Introducción", multiline: true },
      ...processStepFields(5),
    ],
  },
  constructionPortfolio: {
    title: "Construcción · Portafolio",
    fields: [
      { path: "portfolio.sectionLabel", label: "Rótulo de sección" },
      { path: "portfolio.title", label: "Título" },
      { path: "portfolio.intro", label: "Introducción", multiline: true },
      ...portfolioItemFields(5),
    ],
  },
  constructionDifferentiators: {
    title: "Construcción · Diferenciadores",
    fields: [
      { path: "differentiators.sectionLabel", label: "Rótulo de sección" },
      { path: "differentiators.title", label: "Título" },
      { path: "differentiators.statValue", label: "Tarjeta flotante · valor (ej. 100%)" },
      { path: "differentiators.statCaption", label: "Tarjeta flotante · texto", multiline: true },
      { path: "differentiators.imageSrc", label: "Imagen lateral (/public/…)" },
      { path: "differentiators.imageAlt", label: "Imagen lateral · texto alternativo" },
      ...diffItemFields(4),
    ],
  },
  constructionClosing: {
    title: "Construcción · Cierre (antes del pie)",
    fields: [
      { path: "closing.title", label: "Título" },
      { path: "closing.lead", label: "Texto", multiline: true },
      { path: "closing.contactCta", label: "Botón contacto" },
      { path: "closing.portfolioCta", label: "Botón portafolio" },
    ],
  },
};

export function isConstructionSectionId(id: string): boolean {
  return id in CONSTRUCTION_SECTION_EDIT_META;
}
