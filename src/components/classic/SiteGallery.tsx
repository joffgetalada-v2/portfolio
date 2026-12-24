import type { Site } from "@/content/projects";
import { ArrowIcon } from "@/components/ui/icons";
import { SiteTile } from "./tiles/SiteTile";

// Compact cards under a platform's case studies: four to a row on wide screens, two on phones.
export function SiteGallery({ id, title, note, sites }: { id: string; title: string; note: string; sites: Site[] }) {
  const titleId = `${id}-title`;
  return (
    <section aria-labelledby={titleId} className="mt-20 border-t border-line pt-14 md:mt-24 md:pt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 id={titleId} className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
          {title}
        </h3>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">{sites.length} sites</p>
      </div>
      <p className="mt-4 max-w-[42rem] text-pretty text-[15px] leading-relaxed text-ink/75">{note}</p>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:mt-12 md:grid-cols-3 md:gap-y-12 lg:grid-cols-4">
        {sites.map((s) => (
          <li key={s.id} className="flex min-w-0">
            <SiteCard site={s} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function SiteCard({ site }: { site: Site }) {
  const titleId = `site-${site.id}-title`;
  const meta = [site.platform, site.place].filter(Boolean).join(" · ");
  const badge = site.concept ? "Concept redesign" : site.demo ? "Demo project" : null;
  return (
    // .wt: hovering or focusing anywhere on the card scrolls the preview (globals.css).
    <article aria-labelledby={titleId} className="wt group/site relative flex w-full min-w-0 flex-col">
      <SiteTile site={site} />

      <h4 id={titleId} className="mt-4 text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[16px]">
        {/* The ::after covers the card, so the preview opens the site too. */}
        <a
          href={site.link}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm decoration-accent decoration-1 underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:underline"
        >
          {site.name}
          <ArrowIcon
            dir="up-right"
            className="ml-1 inline-block size-3.5 -translate-y-px align-middle text-accent transition-transform duration-300 group-hover/site:-translate-y-0.5 group-hover/site:translate-x-px"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </h4>

      <p className="mt-1.5 text-[13.5px] leading-snug text-ink/70">{site.about}</p>

      {/* mt-auto lines the meta rows up along a row of cards */}
      <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 font-mono text-[10px] uppercase leading-[1.5] tracking-[0.14em] text-ink-muted">
        {badge && (
          <span className="rounded-full border border-accent/45 px-2 py-px tracking-[0.12em] text-accent">{badge}</span>
        )}
        <span>{meta}</span>
      </p>
    </article>
  );
}
