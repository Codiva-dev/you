"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { SiteAssetUploadButton } from "@/components/admin/SiteAssetUploadButton";
import {
  CONSTRUCTION_SECTION_EDIT_META,
  isConstructionSectionId,
} from "@/components/admin/construction-edit-registry";
import { SECTION_EDIT_META } from "@/components/admin/site-edit-registry";
import { useSiteContentEditOptional } from "@/components/admin/site-content-edit-provider";
import { SITE_CONTACT } from "@/constants/site-contact";
import type { HomeCopy } from "@/i18n/home";
import { HOME_COPY } from "@/i18n/home";
import type { Locale } from "@/i18n/types";
import { getByDotPath, setByDotPath } from "@/lib/dot-path";
import { deepMerge } from "@/lib/site-content/deep-merge";
import { mergeConstructionCopy } from "@/lib/site-content/merge-construction";
import { mergeHomeCopy, mergeSiteContact } from "@/lib/site-content/merge-public";
import type { SiteContentFile } from "@/lib/site-content/types";

function readField(
  locale: Locale,
  section: keyof HomeCopy,
  fieldKey: string,
  working: SiteContentFile,
): string {
  const defaults = HOME_COPY[locale][section];
  const defRec = typeof defaults === "object" && defaults !== null ? (defaults as Record<string, unknown>) : {};
  const patchRoot = (working.homeCopyByLocale?.[locale] ?? {}) as Record<string, unknown>;
  const patchSec = (patchRoot[section] ?? {}) as Record<string, unknown>;
  const v = patchSec[fieldKey] ?? defRec[fieldKey];
  if (Array.isArray(v)) return v.join("\n");
  return v != null ? String(v) : "";
}

function readConstructionField(locale: Locale, path: string, working: SiteContentFile): string {
  const merged = mergeConstructionCopy(locale, working);
  const v = getByDotPath(merged, path);
  if (Array.isArray(v)) return v.map((x) => String(x)).join("\n");
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  return v != null ? String(v) : "";
}

export function AdminEditDrawer() {
  const ctx = useSiteContentEditOptional();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const draftTouchedRef = useRef(false);

  const active = ctx?.activeSection ?? null;
  const locale = ctx?.marketingLocale ?? "es";
  const working = ctx?.working;

  const constructionMeta = useMemo(() => {
    if (!active || !isConstructionSectionId(active)) return null;
    return CONSTRUCTION_SECTION_EDIT_META[active];
  }, [active]);

  const meta =
    active && active !== "contact" && !constructionMeta ? (SECTION_EDIT_META[active] ?? null) : null;

  useEffect(() => {
    draftTouchedRef.current = false;
  }, [active, locale]);

  useEffect(() => {
    if (!ctx || !active || !working) return;

    if (active === "contact") {
      const m = mergeSiteContact(working);
      setDraft({
        addressLine: m.addressLine,
        phoneDisplay: m.phoneDisplay,
        phoneHref: m.phoneHref,
        emailDisplay: m.emailDisplay,
        emailHref: m.emailHref,
      });
      return;
    }

    if (constructionMeta) {
      const next: Record<string, string> = {};
      for (const f of constructionMeta.fields) {
        next[f.path] = readConstructionField(locale, f.path, working);
      }
      setDraft(next);
      return;
    }

    if (active === "footer" && meta) {
      const m = mergeSiteContact(working);
      const next: Record<string, string> = {
        addressLine: m.addressLine,
        phoneDisplay: m.phoneDisplay,
        phoneHref: m.phoneHref,
      };
      for (const f of meta.fields) {
        const compound = `${String(f.section)}.${f.key}`;
        next[compound] = readField(locale, f.section, f.key, working);
      }
      setDraft(next);
      return;
    }

    if (!meta) {
      setDraft({});
      return;
    }

    const next: Record<string, string> = {};
    for (const f of meta.fields) {
      const compound = `${String(f.section)}.${f.key}`;
      next[compound] = readField(locale, f.section, f.key, working);
    }
    setDraft(next);
  }, [ctx, active, locale, working, meta, constructionMeta]);

  const title = useMemo(() => {
    if (active === "contact") return "Datos de contacto globales";
    if (active === "footer") return "Pie de página — textos y contacto";
    if (constructionMeta) return constructionMeta.title;
    return meta?.title ?? "Editar";
  }, [active, meta, constructionMeta]);

  const tryClose = useCallback(() => {
    if (!ctx) return;
    if (!draftTouchedRef.current) {
      ctx.closeDrawer();
      return;
    }
    if (window.confirm("¿Cerrar sin aplicar los cambios de este bloque?")) {
      draftTouchedRef.current = false;
      ctx.closeDrawer();
    }
  }, [ctx]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      tryClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, tryClose]);

  if (!ctx || !active) return null;

  const edit = ctx;

  function markDraftTouched() {
    draftTouchedRef.current = true;
  }

  function apply() {
    if (active === "contact") {
      draftTouchedRef.current = false;
      edit.patchWorking((w) => ({
        ...w,
        contact: {
          ...w.contact,
          addressLine: draft.addressLine ?? "",
          phoneDisplay: draft.phoneDisplay ?? "",
          phoneHref: draft.phoneHref ?? "",
          emailDisplay: draft.emailDisplay ?? "",
          emailHref: draft.emailHref ?? "",
        },
      }));
      edit.closeDrawer();
      return;
    }

    if (constructionMeta) {
      const patchRoot: Record<string, unknown> = {};
      for (const f of constructionMeta.fields) {
        const raw = draft[f.path] ?? "";
        let val: unknown = raw;
        if (f.lines) {
          val = raw
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (f.number) {
          val = Math.max(0, parseInt(raw, 10) || 0);
        } else if (!f.multiline) {
          val = raw.trim();
        }
        setByDotPath(patchRoot, f.path, val);
      }
      draftTouchedRef.current = false;
      edit.patchWorking((w) => {
        const next = structuredClone(w);
        const prevLocale = (next.constructionCopyByLocale?.[locale] as Record<string, unknown> | undefined) ?? {};
        next.constructionCopyByLocale = {
          ...(next.constructionCopyByLocale ?? {}),
          [locale]: deepMerge(prevLocale, patchRoot),
        };
        return next;
      });
      edit.closeDrawer();
      return;
    }

    if (!meta) return;

    const bySection: Partial<Record<keyof HomeCopy, Record<string, unknown>>> = {};
    for (const f of meta.fields) {
      const compound = `${String(f.section)}.${f.key}`;
      const raw = draft[compound] ?? "";
      let val: unknown = raw;
      if (f.lines) {
        val = raw
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      }
      const sec = f.section;
      if (!bySection[sec]) bySection[sec] = {};
      bySection[sec]![f.key] = val;
    }

    draftTouchedRef.current = false;
    edit.patchWorking((w) => {
      const next = structuredClone(w);
      const hl = { ...(next.homeCopyByLocale ?? {}) };
      const curLoc = { ...((hl[locale] as Record<string, unknown> | undefined) ?? {}) };

      for (const [sec, patch] of Object.entries(bySection)) {
        const sk = sec as keyof HomeCopy;
        const prev = (curLoc[sk] as Record<string, unknown> | undefined) ?? {};
        curLoc[sk] = { ...prev, ...patch };
      }

      hl[locale] = curLoc;
      next.homeCopyByLocale = hl as SiteContentFile["homeCopyByLocale"];

      if (active === "footer") {
        next.contact = {
          ...next.contact,
          addressLine: draft.addressLine ?? "",
          phoneDisplay: draft.phoneDisplay ?? "",
          phoneHref: draft.phoneHref ?? "",
          emailDisplay: draft.emailDisplay ?? "",
          emailHref: draft.emailHref ?? "",
        };
      }

      return next;
    });
    edit.closeDrawer();
  }

  return (
    <div className="fixed inset-0 z-[210] flex justify-end">
      <button type="button" className="flex-1 bg-black/40 backdrop-blur-[1px]" aria-label="Cerrar panel" onClick={tryClose} />
      <aside className="flex h-full w-full max-w-md flex-col border-l border-brand-border bg-brand-bg shadow-2xl">
        <header className="flex items-start justify-between gap-3 border-b border-brand-border px-5 py-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted">
              {locale.toUpperCase()} · {active}
            </p>
            <h2 className="font-heading text-lg font-semibold text-brand-text">{title}</h2>
          </div>
          <button
            type="button"
            className="rounded-sm border border-brand-border px-2 py-1 text-xs text-brand-muted hover:text-brand-text"
            onClick={tryClose}
          >
            ✕
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4" onChange={markDraftTouched}>
          {active === "contact" ? (
            <>
              <p className="text-sm leading-relaxed text-brand-muted">
                Dirección, teléfono y correo del pie en todas las páginas. El bloque de contacto del inicio usa los mismos datos.
              </p>
              <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                Dirección
                <textarea
                  rows={3}
                  value={draft.addressLine ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, addressLine: e.target.value }))}
                  className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                Teléfono (visible)
                <input
                  type="text"
                  value={draft.phoneDisplay ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, phoneDisplay: e.target.value }))}
                  className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                Enlace (tel:…)
                <input
                  type="text"
                  value={draft.phoneHref ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, phoneHref: e.target.value }))}
                  placeholder={SITE_CONTACT.phoneHref}
                  className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                Correo (visible)
                <input
                  type="text"
                  value={draft.emailDisplay ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, emailDisplay: e.target.value }))}
                  placeholder={SITE_CONTACT.emailDisplay}
                  className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                Enlace (mailto:…)
                <input
                  type="text"
                  value={draft.emailHref ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, emailHref: e.target.value }))}
                  placeholder={SITE_CONTACT.emailHref}
                  className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                />
              </label>
            </>
          ) : constructionMeta ? (
            <>
              <p className="text-sm leading-relaxed text-brand-muted">
                Los textos se guardan en el JSON del sitio y se fusionan con los valores por defecto del código.
              </p>
              {constructionMeta.fields.map((f) => (
                <label key={f.path} className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                  {f.label}
                  {f.multiline || f.lines ? (
                    <textarea
                      rows={f.lines ? 6 : 3}
                      value={draft[f.path] ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, [f.path]: e.target.value }))}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  ) : (
                    <input
                      type="text"
                      value={draft[f.path] ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, [f.path]: e.target.value }))}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  )}
                </label>
              ))}
            </>
          ) : meta ? (
            <>
              {active === "footer" ? (
                <p className="text-sm leading-relaxed text-brand-muted">
                  Edita el texto del pie y la dirección o teléfono; se actualizan en el pie de todo el sitio y en la sección de contacto del inicio.
                </p>
              ) : null}
              {meta.fields.map((f) => {
                const compound = `${String(f.section)}.${f.key}`;
                return (
                  <label key={compound} className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                    <span className="text-brand-subtle">{String(f.section)}</span> · {f.label}
                    {f.multiline || f.lines ? (
                      <textarea
                        rows={f.lines ? 6 : 3}
                        value={draft[compound] ?? ""}
                        onChange={(e) => setDraft((d) => ({ ...d, [compound]: e.target.value }))}
                        className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                      />
                    ) : (
                      <input
                        type="text"
                        value={draft[compound] ?? ""}
                        onChange={(e) => setDraft((d) => ({ ...d, [compound]: e.target.value }))}
                        className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                      />
                    )}
                    {f.assetUpload ? (
                      <SiteAssetUploadButton
                        kind={f.assetUpload.kind}
                        subfolder={f.assetUpload.subfolder}
                        onUploaded={(url) => {
                          markDraftTouched();
                          setDraft((d) => ({ ...d, [compound]: url }));
                        }}
                      />
                    ) : null}
                  </label>
                );
              })}
              {active === "footer" ? (
                <>
                  <div className="border-t border-brand-border pt-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted">Datos globales de contacto</p>
                  </div>
                  <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                    Dirección
                    <textarea
                      rows={3}
                      value={draft.addressLine ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, addressLine: e.target.value }))}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                    Teléfono (visible)
                    <input
                      type="text"
                      value={draft.phoneDisplay ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, phoneDisplay: e.target.value }))}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                    Enlace (tel:…)
                    <input
                      type="text"
                      value={draft.phoneHref ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, phoneHref: e.target.value }))}
                      placeholder={SITE_CONTACT.phoneHref}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                    Correo (visible)
                    <input
                      type="text"
                      value={draft.emailDisplay ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, emailDisplay: e.target.value }))}
                      placeholder={SITE_CONTACT.emailDisplay}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                    Enlace (mailto:…)
                    <input
                      type="text"
                      value={draft.emailHref ?? ""}
                      onChange={(e) => setDraft((d) => ({ ...d, emailHref: e.target.value }))}
                      placeholder={SITE_CONTACT.emailHref}
                      className="mt-2 w-full rounded-sm border border-brand-border bg-brand-bg px-3 py-2 text-sm"
                    />
                  </label>
                </>
              ) : null}
            </>
          ) : (
            <p className="text-sm text-brand-muted">Sección no editable desde aquí.</p>
          )}
        </div>

        <footer className="border-t border-brand-border px-5 py-4">
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="rounded-sm border border-brand-border px-4 py-2 text-sm font-semibold text-brand-text"
              onClick={tryClose}
            >
              Cancelar
            </button>
            <button type="button" className="rounded-sm bg-brand-accent px-4 py-2 text-sm font-semibold text-brand-white" onClick={apply}>
              Aplicar
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}
