"use client";

import { useEffect, useRef } from "react";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { useSiteContentEditOptional } from "@/components/admin/site-content-edit-provider";
import { EditableSection } from "@/components/admin/editable-section";
import { TeamMemberFlipCard } from "@/components/home/TeamMemberFlipCard";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import type { TeamMember } from "@/data/team";
import type { AboutHistoryMilestone } from "@/i18n/home";
import { mergeTeamFromFile } from "@/lib/site-content/merge-public";
import type { Locale } from "@/i18n/types";

interface AboutNarrativeSectionProps {
  locale: Locale;
  serverTeam: TeamMember[];
}

function MilestoneCard({ milestone, staggerIndex }: { milestone: AboutHistoryMilestone; staggerIndex: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.classList.add("about-milestone--inview");
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("about-milestone--inview");
        } else {
          el.classList.remove("about-milestone--inview");
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="about-milestone group relative"
      style={{ transitionDelay: `${staggerIndex * 75}ms` }}
    >
      <div className="pointer-events-none absolute -inset-x-1 -inset-y-2 rounded-2xl bg-gradient-to-br from-brand-accent/[0.06] via-transparent to-brand-you/[0.05] opacity-0 blur-xl transition-opacity duration-500 group-[.about-milestone--inview]:opacity-100" aria-hidden />
      <div className="relative flex flex-col gap-5 rounded-2xl border border-brand-border/70 bg-brand-bg/90 p-6 shadow-sm backdrop-blur-[2px] transition-shadow duration-500 group-[.about-milestone--inview]:shadow-md md:flex-row md:items-stretch md:gap-8 md:p-8">
        <div className="flex shrink-0 flex-row items-baseline gap-3 md:w-40 md:flex-col md:items-start md:gap-1">
          <span className="font-heading text-2xl font-bold tabular-nums tracking-tight text-brand-you md:text-3xl">
            {milestone.year}
          </span>
          <span className="hidden h-px w-full bg-gradient-to-r from-brand-accent/50 to-transparent md:block" aria-hidden />
        </div>
        <div className="min-w-0 flex-1 border-t border-brand-border/50 pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <h3 className="font-heading text-lg font-semibold tracking-tight text-brand-text sm:text-xl">{milestone.headline}</h3>
          <p className="mt-3 text-sm leading-[1.75] text-brand-muted sm:text-base sm:leading-[1.8]">{withYouWordmark(milestone.detail)}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Página «Nosotros» — layout narrativo: manifesto, historia, equipo.
 */
export function AboutNarrativeSection({ locale, serverTeam }: AboutNarrativeSectionProps) {
  const { homeCopy: copy } = useLiveSite();
  const edit = useSiteContentEditOptional();
  const team = edit ? mergeTeamFromFile(edit.working) : serverTeam;
  const { about } = copy;

  return (
    <article className="border-b border-brand-border bg-brand-bg">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-accent/[0.07] via-brand-bg to-brand-surface/80 py-16 sm:py-24">
        <div
          className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-brand-text sm:text-5xl lg:text-[3.25rem]">
              {about.title}
            </h1>
            <p className="max-w-xl font-heading text-xl font-semibold leading-snug text-brand-accent sm:text-2xl">{about.tagline}</p>
            <div className="max-w-2xl space-y-4 text-base leading-[1.8] text-brand-muted">
              {about.intro.map((p) => (
                <p key={p}>{withYouWordmark(p)}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden border-t border-brand-border bg-gradient-to-b from-brand-surface/50 via-brand-bg to-brand-bg py-16 sm:py-20 lg:py-24"
        aria-labelledby="about-history-heading"
      >
        <div
          className="pointer-events-none absolute left-[max(0px,calc(50%-28rem))] top-0 hidden h-full w-px bg-gradient-to-b from-brand-accent/25 via-brand-accent/15 to-transparent lg:block"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-4xl lg:px-8">
          <div className="text-center lg:text-left">
            <h2 id="about-history-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
              {about.historyTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-muted lg:mx-0">{withYouWordmark(about.historyIntro)}</p>
          </div>

          <div className="relative mt-14 space-y-8 sm:mt-16 sm:space-y-10">
            <div
              className="pointer-events-none absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand-accent/35 via-brand-accent/20 to-transparent sm:left-5 lg:left-8"
              aria-hidden
            />
            <div className="space-y-8 sm:space-y-10 sm:pl-4 lg:pl-6">
              {about.historyMilestones.map((milestone, i) => (
                <MilestoneCard key={`${milestone.year}-${milestone.headline}`} milestone={milestone} staggerIndex={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-surface/40 py-16 sm:py-20" aria-labelledby="about-team-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="about-team-heading" className="text-center font-heading text-2xl font-semibold text-brand-text sm:text-3xl lg:text-left">
            {about.teamTitle}
          </h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <TeamMemberFlipCard key={member.id} member={member} locale={locale} />
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}

/** Wrapper con sección editable admin. */
export function AboutNarrativePage({ locale, serverTeam }: { locale: Locale; serverTeam: TeamMember[] }) {
  return (
    <EditableSection sectionId="about" label="Editar">
      <AboutNarrativeSection locale={locale} serverTeam={serverTeam} />
    </EditableSection>
  );
}
