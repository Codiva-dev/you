"use client";

import { EditableSection } from "@/components/admin/editable-section";
import { useSiteContentEditOptional } from "@/components/admin/site-content-edit-provider";
import { TeamMemberFlipCard } from "@/components/home/TeamMemberFlipCard";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import type { TeamMember } from "@/data/team";
import { mergeTeamFromFile } from "@/lib/site-content/merge-public";

export function EquipoSection({ serverTeam }: { serverTeam: TeamMember[] }) {
  const { homeCopy: copy, locale } = useLiveSite();
  const edit = useSiteContentEditOptional();
  const team = edit ? mergeTeamFromFile(edit.working) : serverTeam;

  return (
    <EditableSection sectionId="about" label="Editar">
      <section className="border-b border-brand-border bg-brand-bg py-16 sm:py-24" aria-labelledby="equipo-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 id="equipo-heading" className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">
            {copy.about.teamTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
            {copy.about.clientsSubtitle}
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <TeamMemberFlipCard key={member.id} member={member} locale={locale} />
            ))}
          </ul>
        </div>
      </section>
    </EditableSection>
  );
}
