import { trackingStudy as study } from "@/content/case-studies";
import { CaseStudyBody } from "./CaseStudyBody";

// Case study with no client name or screenshots, so it sits below the platform tabs.
export function TrackingStudy() {
  return (
    <article aria-labelledby="tracking-title" className="mt-20 grid gap-6 border-t border-line pt-14 md:mt-24 md:grid-cols-12 md:gap-10 md:pt-16">
      <div className="md:col-span-5">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">Tracking case study</p>
        <h3 id="tracking-title" className="mt-4 text-balance text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
          {study.title}
        </h3>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[13.5px]">
          {[
            ["Client", study.client],
            ["Platform", study.platform],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">{term}</dt>
              <dd className="mt-1 text-ink/90">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="min-w-0 *:first:mt-0 md:col-span-7">
        <CaseStudyBody study={study} />
        <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-2">
          {study.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-ink/80">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
