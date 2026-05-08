import { CONSTRUCTION_COPY, type ConstructionCopy } from "@/i18n/construction-page";
import type { Locale } from "@/i18n/types";
import { deepMerge } from "@/lib/site-content/deep-merge";
import type { SiteContentFile } from "@/lib/site-content/types";

function mergeIndexedObjects<T extends Record<string, unknown>>(
  baseItems: readonly T[],
  mergedItems: readonly unknown[] | undefined,
): T[] {
  if (!mergedItems?.length) return [...baseItems] as T[];
  return baseItems.map((item, i) => {
    const p = mergedItems[i];
    if (p && typeof p === "object" && !Array.isArray(p)) return { ...item, ...(p as T) };
    return item;
  });
}

/** Fusiona `content/site-content.json` → `constructionCopyByLocale[locale]` sobre los textos por defecto. */
export function mergeConstructionCopy(locale: Locale, file: SiteContentFile): ConstructionCopy {
  const base = structuredClone(CONSTRUCTION_COPY[locale]);
  const patch = file.constructionCopyByLocale?.[locale];
  if (!patch || typeof patch !== "object") return base;

  const merged = deepMerge(base as unknown as Record<string, unknown>, patch as Record<string, unknown>) as unknown as ConstructionCopy;

  merged.services.items = mergeIndexedObjects(
    base.services.items as unknown as Record<string, unknown>[],
    merged.services.items as unknown[],
  ) as unknown as ConstructionCopy["services"]["items"];

  merged.portfolio.items = mergeIndexedObjects(
    base.portfolio.items as unknown as Record<string, unknown>[],
    merged.portfolio.items as unknown[],
  ) as unknown as ConstructionCopy["portfolio"]["items"];

  merged.process.steps = mergeIndexedObjects(
    base.process.steps as unknown as Record<string, unknown>[],
    merged.process.steps as unknown[],
  ) as unknown as ConstructionCopy["process"]["steps"];

  merged.differentiators.items = mergeIndexedObjects(
    base.differentiators.items as unknown as Record<string, unknown>[],
    merged.differentiators.items as unknown[],
  ) as unknown as ConstructionCopy["differentiators"]["items"];

  merged.services.items = merged.services.items.map((it, i) => ({
    ...it,
    id: base.services.items[i]!.id,
    tags: Array.isArray(it.tags) && it.tags.length ? it.tags : [...base.services.items[i]!.tags],
  }));

  return merged;
}
