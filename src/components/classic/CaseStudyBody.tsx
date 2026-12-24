import type { CaseStudy } from "@/content/case-studies";

const LABEL = "font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted";

// The middle of the case-study template: the problem, what I did, the result.
export function CaseStudyBody({ study }: { study: CaseStudy }) {
  return (
    <div className="mt-6 space-y-5">
      <div>
        <p className={LABEL}>The problem</p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{study.problem}</p>
      </div>
      <div>
        <p className={LABEL}>What I did</p>
        <ul className="mt-2 space-y-1.5">
          {study.did.map((d) => (
            <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
              <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-accent" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
      {study.result && (
        <div className="border-l border-accent pl-4">
          <p className={LABEL}>Result</p>
          <p className="mt-1.5 font-serif text-[1.2rem] leading-snug text-ink">{study.result}</p>
        </div>
      )}
    </div>
  );
}
