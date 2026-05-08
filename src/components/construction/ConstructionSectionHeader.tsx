/**
 * Encabezados de sección en `/construccion` — alineados con el landing (Featured: título xl/2xl uppercase + intro muted).
 */
export function ConstructionSectionHeader({
  id,
  label,
  title,
  intro,
  /** Margen inferior del bloque (p. ej. `mb-0` dentro de una tarjeta). */
  marginClassName = "mb-10 lg:mb-12",
}: {
  id: string;
  label?: string;
  title: string;
  intro?: string;
  marginClassName?: string;
}) {
  if (intro) {
    return (
      <div
        className={`${marginClassName} flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12`}
      >
        <div className="space-y-2 lg:max-w-xl">
          {label ? (
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">{label}</p>
          ) : null}
          <h2
            id={id}
            className="font-heading text-xl font-semibold uppercase tracking-wide text-brand-text sm:text-2xl"
          >
            {title}
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">{intro}</p>
      </div>
    );
  }

  return (
    <div className={`${marginClassName} space-y-2`}>
      {label ? (
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">{label}</p>
      ) : null}
      <h2 id={id} className="font-heading text-xl font-semibold uppercase tracking-wide text-brand-text sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}
