import type { TeamMember } from "@/data/team";

export type AgendaReadiness = {
  errors: string[];
  /** Reservado; hoy sin avisos en UI. */
  warnings: string[];
  /** Sin errores de contenido (servidor aparte). */
  contentReady: boolean;
};

/**
 * Comprueba correos de equipo y coherencia del mapa de asignación (contenido editable en Listas).
 */
export function computeAgendaReadiness(input: {
  team: TeamMember[];
  propertyAdvisorByCatalogId: Record<string, string>;
}): AgendaReadiness {
  const { team, propertyAdvisorByCatalogId: map } = input;
  const errors: string[] = [];
  const warnings: string[] = [];

  const teamById = new Map(team.map((m) => [m.id, m]));
  const withEmail = team.filter((m) => m.email?.trim());

  if (withEmail.length === 0) {
    errors.push("Equipo: hace falta al menos un correo para agendar, avisar pendientes y recordatorios.");
  }

  for (const [, advisorId] of Object.entries(map)) {
    const aid = advisorId?.trim();
    if (!aid) continue;
    const member = teamById.get(aid);
    if (!member) {
      errors.push(`Asignación: hay un ID de catálogo enlazado a «${aid}», que no está en Equipo.`);
      continue;
    }
    if (!member.email?.trim()) {
      errors.push(
        `Asignación: ${member.name.trim() || aid} está asignado a una ficha pero no tiene correo en Equipo.`,
      );
    }
  }

  return { errors, warnings, contentReady: errors.length === 0 };
}
