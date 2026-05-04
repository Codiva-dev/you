import { PROPERTY_DETAIL_COPY } from "@/i18n/marketing-pages";

type DetailCopy = (typeof PROPERTY_DETAIL_COPY)["es"];

function parseVideoUrl(url: string):
  | { type: "youtube"; embed: string; original: string }
  | { type: "vimeo"; embed: string; original: string }
  | { type: "link"; original: string } {
  const trimmed = url.trim();
  const yt =
    trimmed.match(/(?:youtube\.com\/(?:watch\?(?:[^#&]*&)?v=|embed\/)|youtu\.be\/)([\w-]{11})/) ??
    trimmed.match(/youtube\.com\/shorts\/([\w-]{11})/);
  if (yt?.[1]) {
    return {
      type: "youtube",
      embed: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`,
      original: trimmed,
    };
  }
  const vm = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm?.[1]) {
    return { type: "vimeo", embed: `https://player.vimeo.com/video/${vm[1]}`, original: trimmed };
  }
  return { type: "link", original: trimmed };
}

function VideoEmbedCard({
  parsed,
  copy,
}: {
  parsed: ReturnType<typeof parseVideoUrl> & { type: "youtube" | "vimeo" };
  copy: DetailCopy;
}) {
  const title =
    parsed.type === "youtube"
      ? copy.videoProviderYoutube
      : copy.videoProviderVimeo;

  return (
    <div className="overflow-hidden rounded-lg border border-brand-border bg-brand-bg shadow-[0_2px_12px_-4px_rgba(26,30,97,0.12)]">
      <div className="aspect-video w-full bg-gradient-to-br from-brand-you/[0.06] to-brand-surface">
        <iframe
          src={parsed.embed}
          title={title}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-border/60 bg-brand-surface/50 px-3 py-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-muted">{title}</span>
        <a
          href={parsed.original}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-brand-accent-strong underline-offset-2 hover:underline"
        >
          {copy.videoOpenNewTab}
        </a>
      </div>
    </div>
  );
}

function VideoLinkCard({ url, copy }: { url: string; copy: DetailCopy }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-brand-border bg-brand-surface/40 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-accent/10 text-brand-accent-strong" aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 8l8-4 8 4-8 4-8-4z" strokeLinejoin="round" />
          <path d="M4 12l8 4 8-4M4 16l8 4 8-4" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-subtle">{copy.videoExternalHeading}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block break-all text-sm font-semibold text-brand-accent-strong underline-offset-2 hover:underline"
        >
          {copy.videoOpenLabel}
        </a>
      </div>
    </div>
  );
}

export function PropertyVideoSection({ urls, copy }: { urls: readonly string[]; copy: DetailCopy }) {
  if (!urls.length) return null;

  const single = urls.length === 1;
  const listClass = single ? "mt-5 flex justify-center" : "mt-5 grid gap-6 lg:grid-cols-2";

  return (
    <section
      className="rounded-sm border border-brand-border bg-brand-surface/40 p-6 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
      aria-labelledby="prop-videos-heading"
    >
      <h2 id="prop-videos-heading" className="font-heading text-lg font-semibold text-brand-text">
        {copy.videosHeading}
      </h2>
      <ul className={listClass}>
        {urls.map((url) => {
          const parsed = parseVideoUrl(url);
          return (
            <li key={url} className={single ? "w-full max-w-3xl min-w-0" : "min-w-0"}>
              {parsed.type === "youtube" || parsed.type === "vimeo" ? (
                <VideoEmbedCard parsed={parsed} copy={copy} />
              ) : (
                <VideoLinkCard url={parsed.original} copy={copy} />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
