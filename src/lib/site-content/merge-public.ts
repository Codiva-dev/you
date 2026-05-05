import { SITE_CONTACT, type SiteContact } from "@/constants/site-contact";
import type { CatalogProperty } from "@/data/catalog-properties";
import type { DownloadableItem } from "@/data/downloadables";
import { DOWNLOADABLE_ITEMS_BY_LOCALE } from "@/data/downloadables";
import type { FeaturedProperty } from "@/data/properties";
import { FEATURED_PROPERTIES_BY_LOCALE } from "@/data/properties";
import type { TeamMember } from "@/data/team";
import { inferListingType } from "@/lib/catalog-filters";
import { TEAM_MEMBERS } from "@/data/team";
import { clampTeamImageZoom } from "@/lib/team-image-framing";
import type { HomeCopy } from "@/i18n/home";
import type { Locale } from "@/i18n/types";

import { deepMerge } from "./deep-merge";
import type { ClientLogo, SiteContentFile } from "./types";

/**
 * Dos frases tipo pregunta en una sola línea (sin `\n`). Solo aceptamos el corte si cada trozo termina en `?`
 * (evita "¿Disponible? Llámanos" → dos bloques falsos).
 */
function splitConcatenatedQuestionPhrases(chunk: string): string[] {
  const t = chunk.trim();
  if (!t) return [];
  const pieces = t.split(/(?<=\?)\s+/).map((s) => s.trim()).filter(Boolean);
  if (pieces.length <= 1) return [t];
  const allLookLikeQuestions = pieces.every((p) => p.endsWith("?"));
  return allLookLikeQuestions ? pieces : [t];
}

/** Una entrada por línea; soporta `\n`, `\r\n`, varias preguntas en un solo string y arrays legados. */
function normalizeTickerPromoLines(lines: readonly string[]): string[] {
  const out: string[] = [];
  for (const line of lines) {
    const chunk = String(line ?? "").trim();
    if (!chunk) continue;
    const byNewline = chunk.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const segments = byNewline.length ? byNewline : [chunk];
    for (const seg of segments) {
      out.push(...splitConcatenatedQuestionPhrases(seg));
    }
  }
  return out;
}

function normOneLine(s: string): string {
  return s.trim().replace(/\s+/g, " ");
}

/** Quita textos de CTA que a veces se pegaban al chip del ticker (no deben formar parte del mensaje). */
function stripTickerClickBait(s: string): string {
  return normOneLine(
    s.replace(/\s*(Haz clic aquí|Da clic aquí|Click here)\s*/gi, " ").replace(/\s{2,}/g, " "),
  );
}

/**
 * Antes el ticker podía venir como un solo string: promo antigua + "Haz clic aquí" + pregunta de propietarios sin espacio (`?¿`).
 * Separamos en frases; el mensaje de propietarios no debe quedar aquí (va en `owner.title` en la 3.ª rotación).
 */
function splitGluedTickerBlob(segment: string, locale: Locale): string[] {
  let t = stripTickerClickBait(segment);
  if (!t) return [];

  if (locale === "es") {
    return t
      .split(/(?<=\?)(?=¿)/)
      .map((x) => normOneLine(x))
      .filter(Boolean);
  }

  return t
    .split(/(?<=\?)\s*(?=Do you want to sell or rent)/i)
    .map((x) => normOneLine(x))
    .filter(Boolean);
}

/** Frase única antigua "alojamiento o… inversión…" → dos promos al catálogo actuales. */
function expandLegacyDualCatalogQuestion(line: string, locale: Locale): string[] {
  const t = normOneLine(line);
  if (!t) return [];
  if (locale === "es") {
    if (/¿Buscas alojamiento o tu próxima inversión inmobiliaria en México\?/i.test(t) && t.length < 160) {
      return ["¿Buscas alojamiento en México?", "¿Buscas tu próxima inversión inmobiliaria en México?"];
    }
  } else if (/Looking for accommodation or your next real estate investment in Mexico\?/i.test(t) && t.length < 180) {
    return ["Looking for accommodation in Mexico?", "Looking for your next real estate investment in Mexico?"];
  }
  return [t];
}

function repairTickerPromoLines(lines: readonly string[], locale: Locale, ownerTitle: string): string[] {
  const ownerNorm = normOneLine(ownerTitle);
  const out: string[] = [];

  for (const raw of lines) {
    const chunk = String(raw ?? "").trim();
    if (!chunk) continue;
    const glued = splitGluedTickerBlob(chunk, locale);
    const pieces = glued.length ? glued : [stripTickerClickBait(chunk)];

    for (const piece of pieces) {
      if (!piece) continue;
      const expanded = expandLegacyDualCatalogQuestion(piece, locale);
      for (const ex of expanded) {
        const sub = splitConcatenatedQuestionPhrases(ex);
        for (const s of sub) {
          const n = normOneLine(s);
          if (!n || n === ownerNorm) continue;
          out.push(n);
        }
      }
    }
  }

  return out;
}

export function mergeSiteContact(file: SiteContentFile): SiteContact {
  return {
    addressLine: file.contact?.addressLine ?? SITE_CONTACT.addressLine,
    phoneDisplay: file.contact?.phoneDisplay ?? SITE_CONTACT.phoneDisplay,
    phoneHref: file.contact?.phoneHref ?? SITE_CONTACT.phoneHref,
    emailDisplay: file.contact?.emailDisplay ?? SITE_CONTACT.emailDisplay,
    emailHref: file.contact?.emailHref ?? SITE_CONTACT.emailHref,
  };
}

/** Merge persistent file + defaults (usable en cliente y servidor). */
export function mergeHomeCopy(locale: Locale, base: HomeCopy, file: SiteContentFile): HomeCopy {
  let outRecord = structuredClone(base) as unknown as Record<string, unknown>;
  const localePatch = file.homeCopyByLocale?.[locale];
  if (localePatch && typeof localePatch === "object") {
    outRecord = deepMerge(outRecord, localePatch as Record<string, unknown>) as Record<string, unknown>;
  }
  let out = outRecord as unknown as HomeCopy;
  const taglineOverride = file.footerTagline?.[locale];
  const announcementOverride = file.heroAnnouncement?.[locale]?.trim();
  if (taglineOverride) {
    out = { ...out, footer: { ...out.footer, tagline: taglineOverride } };
  }

  const heroPatch = file.homeCopyByLocale?.[locale]?.hero as Record<string, unknown> | undefined;
  const patchTicker = heroPatch?.tickerPromoLines;
  const hasPatchTicker =
    Array.isArray(patchTicker) && (patchTicker as unknown[]).some((x) => String(x ?? "").trim().length > 0);
  const patchLegacyAnnouncement = typeof heroPatch?.announcement === "string" && heroPatch.announcement.trim().length > 0;

  let tickerLines: string[] = [];
  if (hasPatchTicker) {
    tickerLines = normalizeTickerPromoLines(
      (patchTicker as unknown[]).map((x) => String(x).trim()).filter(Boolean),
    );
  } else if (patchLegacyAnnouncement) {
    tickerLines = normalizeTickerPromoLines([String(heroPatch!.announcement).trim()]);
  } else if (announcementOverride) {
    tickerLines = normalizeTickerPromoLines([announcementOverride]);
    if (!tickerLines.length) tickerLines = [announcementOverride];
  }

  if (!tickerLines.length) {
    const merged = out.hero.tickerPromoLines;
    tickerLines = normalizeTickerPromoLines(merged?.length ? [...merged] : [...base.hero.tickerPromoLines]);
  } else {
    tickerLines = normalizeTickerPromoLines(tickerLines);
  }

  let repaired = repairTickerPromoLines(tickerLines, locale, out.owner.title);
  if (!repaired.length) {
    repaired = repairTickerPromoLines(
      normalizeTickerPromoLines([...base.hero.tickerPromoLines]),
      locale,
      out.owner.title,
    );
  }

  out = { ...out, hero: { ...out.hero, tickerPromoLines: repaired } };
  return out;
}

export function mergeClientLogosFromFile(file: SiteContentFile): ClientLogo[] {
  if (file.clientLogos !== undefined) return [...file.clientLogos];
  return [];
}

/** Une JSON persistido con `TEAM_MEMBERS` por `id` para no perder fotos/contacto cuando el archivo no los incluye. */
export function mergeTeamFromFile(file: SiteContentFile): TeamMember[] {
  if (file.team === undefined) return [...TEAM_MEMBERS];
  const defaultsById = new Map(TEAM_MEMBERS.map((m) => [m.id, m]));
  return file.team.map((m) => {
    const base = defaultsById.get(m.id);
    if (!base) return { ...m };
    const role = { ...base.role, ...m.role };
    const trimmedImg = m.imageSrc?.trim();
    const trimmedObjPos = m.imageObjectPosition?.trim();
    const zoomFromFile = m.imageZoom;
    return {
      ...base,
      ...m,
      role,
      imageSrc: trimmedImg ? trimmedImg : base.imageSrc,
      imageFocus: m.imageFocus !== undefined ? m.imageFocus : base.imageFocus,
      imageObjectPosition: trimmedObjPos ? trimmedObjPos : base.imageObjectPosition,
      imageZoom:
        zoomFromFile != null && Number.isFinite(zoomFromFile) ? clampTeamImageZoom(zoomFromFile) : base.imageZoom,
      email: m.email?.trim() ? m.email.trim() : base.email,
      phoneDisplay: m.phoneDisplay?.trim() ? m.phoneDisplay.trim() : base.phoneDisplay,
      phoneHref: m.phoneHref?.trim() ? m.phoneHref.trim() : base.phoneHref,
      social: m.social !== undefined ? m.social : base.social,
    };
  });
}

export function mergeFeaturedFromFile(
  locale: Locale,
  file: SiteContentFile,
  ebCatalog: readonly CatalogProperty[],
): FeaturedProperty[] {
  if (file.featuredCatalogIds !== undefined) {
    const byId = new Map(ebCatalog.map((c) => [c.id, c]));
    return file.featuredCatalogIds
      .map((id) => byId.get(id))
      .filter((c): c is CatalogProperty => c != null && c.active !== false)
      .map((c) => catalogAsFeaturedDetail(c, locale));
  }

  const active = ebCatalog.filter((c) => c.active !== false);
  if (active.length) return active.slice(0, 6).map((c) => catalogAsFeaturedDetail(c, locale));

  return [...FEATURED_PROPERTIES_BY_LOCALE[locale]];
}

export function mergeDownloadablesFromFile(locale: Locale, file: SiteContentFile): DownloadableItem[] {
  const list = file.downloadablesByLocale?.[locale];
  if (list !== undefined) return [...list];
  return [...DOWNLOADABLE_ITEMS_BY_LOCALE[locale]];
}

/** Adapta un ítem del catálogo al layout de ficha (destacadas + catálogo comparten ruta). */
export function catalogAsFeaturedDetail(c: CatalogProperty, locale: Locale): FeaturedProperty {
  const defaultCta = locale === "en" ? "Virtual tours" : "Tours virtuales";
  const defaultStatus = locale === "en" ? "Available" : "Disponible";
  const fallbackDesc =
    locale === "en"
      ? `${c.specs}. ${c.zone}. Contact us for availability and a private visit.`
      : `${c.specs}. ${c.zone}. Consultanos por disponibilidad y visita.`;

  const gallery = c.imageGallery?.map((u) => u.trim()).filter(Boolean);

  const listingType = c.listingType ?? inferListingType(c);

  return {
    id: c.id,
    slug: c.slug,
    title: c.title,
    price: c.price,
    address: c.address?.trim() || c.zone,
    specs: c.specs?.trim() || undefined,
    status: c.status?.trim() || defaultStatus,
    listingType: listingType ?? undefined,
    ctaLabel: c.ctaLabel?.trim() || defaultCta,
    description: c.description?.trim() || fallbackDesc,
    imageSrc: c.imageSrc,
    imageGallery: gallery?.length ? gallery : undefined,
    tourUrl: c.tourUrl,
    neighborhood: c.neighborhood?.trim() || undefined,
    propertyType: c.propertyType?.trim() || undefined,
    bedrooms: c.bedrooms,
    bathrooms: c.bathrooms,
    bathroomsFull: c.bathroomsFull,
    halfBathrooms: c.halfBathrooms,
    areaM2: c.areaM2,
    lotAreaM2: c.lotAreaM2,
    gardenM2: c.gardenM2,
    parkingSpots: c.parkingSpots,
    yearBuilt: c.yearBuilt,
    brochureUrl: c.brochureUrl?.trim() || undefined,
    ebOperations: c.ebOperations,
    expenses: c.expenses?.trim() || undefined,
    floorsCount: c.floorsCount,
    floorNumber: c.floorNumber?.trim() || undefined,
    lotLengthM: c.lotLengthM,
    lotWidthM: c.lotWidthM,
    ebFeatures: c.ebFeatures,
    tagLabels: c.tagLabels,
    videoUrls: c.videoUrls,
    brochureUrls: c.brochureUrls,
    agentName: c.agentName?.trim() || undefined,
    agentEmail: c.agentEmail?.trim() || undefined,
    foreclosure: c.foreclosure,
  };
}
