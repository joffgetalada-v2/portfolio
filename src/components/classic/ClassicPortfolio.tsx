import Image from "next/image";
import Link from "next/link";
import { profile, upworkUrl } from "@/content/profile";
import { site } from "@/content/site";
import { Wordmark } from "@/components/ui/BrandGlyph";
import { ArrowIcon } from "@/components/ui/icons";
import { OffersShort } from "./OffersShort";
import { Label, Section } from "./Section";
import { Services } from "./Services";
import { WorkList } from "./WorkList";

// First sentence gets full ink, the rest is muted.
const splitAt = profile.summary.indexOf(". ") + 1;
const summaryLead = profile.summary.slice(0, splitAt);
const summaryRest = profile.summary.slice(splitAt).trim();

// Plain, crawlable version of the book content.
export function ClassicPortfolio() {
  const links = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    ...(upworkUrl ? [{ label: "Upwork", href: upworkUrl }] : []),
  ];

  // The negative margin cancels the header's scroll padding (globals.css): #classic opens at the very top,
  // where the masthead's own padding clears the header.
  return (
    <main id="classic" className="relative -scroll-mt-20 bg-bg text-ink">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-5 pt-24 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted md:pt-28">
          <span>The classic page</span>
          <span>
            {profile.location} · {profile.timezone}
          </span>
        </div>

        <header className="py-16 md:py-24">
          <p className="text-[15px] text-ink-muted">
            <span className="text-ink">{profile.name}</span> · {profile.location} · {profile.timezone}
          </p>
          <p className="mt-6 text-[clamp(2.1rem,7.4vw,6.6rem)] font-medium leading-[0.95] tracking-[-0.045em] text-ink">
            Senior <em className="font-serif font-normal italic tracking-[-0.02em] text-accent">Shopify Plus</em> developer.
          </p>
          <p className="mt-7 max-w-[42rem] text-pretty text-[17px] leading-[1.5] tracking-[-0.01em] text-ink md:text-[20px]">{profile.pitch}</p>
          <p className="mt-4 max-w-[44rem] text-[13px] leading-relaxed text-ink-muted md:text-[14px]">
            {profile.subline.split(" · ").map((part, i) => (
              <span key={part}>
                {i > 0 && " · "}
                <span className="whitespace-nowrap">{part}</span>
              </span>
            ))}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/agencies"
              prefetch={false}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f3f3ef] px-5 text-[14px] font-medium text-[#0b0b0a] transition-colors hover:bg-white"
            >
              Work with me
              <ArrowIcon className="size-4" />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] text-ink transition-colors hover:border-white/45"
            >
              Email me
            </a>
            <a
              href={site.cvPath}
              download
              className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-[14px] text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
            >
              <ArrowIcon dir="down" className="size-4" />
              Download CV (PDF)
            </a>
          </div>
        </header>

        <Section
          id="services"
          n="01"
          title={
            <>
              How I help <span className="not-italic">agencies and brands</span>
            </>
          }
          wide
          aside={<p className="max-w-[30rem] text-pretty text-[15px] leading-relaxed text-ink/80">{profile.audience}</p>}
        >
          <Services />
          <OffersShort />
        </Section>

        <Section
          id="work"
          n="02"
          title={
            <>
              Selected <span className="not-italic">work</span>
            </>
          }
          wide
          aside={<p className="max-w-[26rem] text-[14px] leading-relaxed text-ink-muted">{profile.workIntro}</p>}
        >
          <WorkList />
          <section id="shopify-products" aria-labelledby="shopify-products-title" className="mt-16 border-t border-line pt-12 md:mt-20 md:pt-16">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Label>Independent product</Label>
                <h3 id="shopify-products-title" className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] italic leading-tight tracking-[-0.015em] text-ink">
                  Shopify products I&rsquo;ve built
                </h3>
              </div>
              <p className="max-w-[22rem] text-[14px] leading-relaxed text-ink-muted">
                Independent tools for merchants and developers, from reusable Shopify sections to practical planning spreadsheets.
              </p>
            </div>
            <article className="grid overflow-hidden rounded-xl border border-line bg-bg-raised md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <div className="flex min-w-0 items-center justify-center border-b border-line bg-paper p-4 md:border-b-0 md:border-r md:p-6">
                <Image
                  src="/works/shoppable-gallery-pro-portfolio.webp"
                  alt="Shoppable Gallery Pro demo storefront showing a four-column product gallery with a new badge, sold-out badge, prices and product buttons."
                  width={1152}
                  height={806}
                  sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full rounded-sm shadow-sm"
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8">
                <Label className="text-accent">Shopify theme section</Label>
                <h4 className="mt-3 text-[clamp(1.5rem,2.5vw,2rem)] font-medium leading-tight tracking-[-0.025em] text-ink">Shoppable Gallery Pro</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  Create responsive product galleries and shoppable lookbooks with custom images, product links, optional pricing and badges. Built in Liquid and tested on Dawn and Horizon.
                </p>
                <p className="mt-4 font-mono text-[12px] tabular-nums text-ink">
                  <span className="text-accent">US$9</span> · One-time, single-store license
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://payhip.com/b/tz3SP"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    View product
                    <ArrowIcon dir="up-right" className="size-4 text-accent" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href="https://payhip.com/ShoppableGalleryPro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 px-2 text-[14px] text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                  >
                    Visit product store
                    <ArrowIcon dir="up-right" className="size-3.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <p className="mt-4 text-[12px] leading-relaxed text-ink-muted">Standalone digital download, separate from my client services.</p>
              </div>
            </article>
            <article className="mt-4 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-line bg-bg-raised p-5 sm:p-6">
              <div className="min-w-0 max-w-[42rem]">
                <Label className="text-accent">Shopify planning workbook</Label>
                <h4 className="mt-2 text-[20px] font-medium leading-tight tracking-[-0.02em] text-ink">Shopify Profit &amp; Break-even Calculator</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                  Editable Excel workbook for estimating order contribution, acquisition costs and break-even ROAS using your own assumptions.
                </p>
              </div>
              <a href="https://payhip.com/b/hvuEY" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] font-medium text-ink transition-colors hover:border-accent hover:text-accent">
                View calculator · US$7
                <ArrowIcon dir="up-right" className="size-4 text-accent" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </article>
            <aside id="digital-templates" aria-labelledby="digital-templates-title" className="mt-8 border-t border-line pt-6">
              <h4 id="digital-templates-title" className="text-[16px] font-medium text-ink">Other digital templates</h4>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">Editable downloads for job applications and personal budgeting, separate from my Shopify services.</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  { name: "ATS-Friendly Resume Template Bundle", price: "US$9", href: "https://payhip.com/b/gslX3" },
                  { name: "Budget & Debt Tracker", price: "US$7", href: "https://payhip.com/b/hmE23" },
                ].map((product) => (
                  <li key={product.href}>
                    <a href={product.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-md border border-line px-3 py-2 text-[13px] text-ink-muted transition-colors hover:border-accent hover:text-ink">
                      <span>{product.name}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-[12px] text-accent">
                        {product.price}
                        <ArrowIcon dir="up-right" className="size-3.5" />
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </section>
        </Section>

        <Section id="about" n="03" title="About">
          <p className="max-w-[46rem] text-pretty text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.32] tracking-[-0.02em] text-ink/60">
            <span className="text-ink">{summaryLead}</span> {summaryRest}
          </p>
          <p className="mt-6 max-w-[42rem] text-[16px] leading-relaxed text-ink-muted">{profile.summaryMore}</p>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-3 border-t border-line pt-5">
                <dt className="max-w-[13rem] text-balance text-[13px] leading-snug text-ink-muted">{s.label}</dt>
                <dd className="order-first font-display text-[clamp(3rem,6vw,4.75rem)] leading-[0.9] tracking-[0.01em] text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {profile.strengths.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-5">
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] font-medium tracking-[-0.015em] text-ink">{s.title}</span>
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="process"
          n="04"
          title={
            <>
              How we&rsquo;ll <span className="not-italic">work together</span>
            </>
          }
        >
          <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {profile.process.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-5">
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] font-medium tracking-[-0.015em] text-ink">{s.title}</span>
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" n="05" title="Experience">
          <ol className="relative">
            {profile.experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="grid gap-3 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-9 md:gap-8 md:py-10 md:first:pt-0">
                <div className="md:col-span-3">
                  <p className="flex items-center gap-2.5 font-mono text-[11.5px] tabular-nums text-ink">
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full ${job.end === null ? "bg-accent shadow-[0_0_0_4px_rgba(217,183,126,0.15)]" : "bg-white/30"}`}
                    />
                    {job.period}
                  </p>
                  <p className="mt-1.5 pl-4 font-mono text-[11px] text-ink-muted">{job.place}</p>
                </div>
                <div className="min-w-0 md:col-span-6">
                  <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-ink">{job.role}</h3>
                  <p className="mt-1 font-serif text-[1.2rem] italic text-ink-muted">{job.company}</p>
                  {"note" in job && <p className="mt-2 text-[13.5px] leading-snug text-ink-muted">{job.note}</p>}
                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                        <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-white/25" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" n="06" title="Skills">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {profile.skills.map((g) => (
              <div key={g.group} className="border-t border-line pt-5 sm:last:odd:col-span-2">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-[13.5px] text-ink/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="education"
          n="07"
          title={
            <>
              Education <span className="not-italic text-ink-muted">&amp;</span> languages
            </>
          }
        >
          <div className="grid gap-10 sm:grid-cols-2">
            <div className="border-t border-line pt-5">
              <Label>Education</Label>
              <h3 className="mt-4 text-[20px] font-medium leading-snug tracking-[-0.02em] text-ink">{profile.education.degree}</h3>
              <p className="mt-1.5 font-serif text-[1.2rem] italic text-ink-muted">{profile.education.school}</p>
              <p className="mt-3 font-mono text-[12px] text-ink-muted">{profile.education.year}</p>
            </div>
            <div className="border-t border-line pt-5">
              <Label>Languages</Label>
              <ul className="mt-4 space-y-2">
                {profile.languages.map((l) => {
                  const [name, level] = l.split(/\s*\(/);
                  return (
                    <li key={l} className="flex flex-wrap items-baseline gap-x-2 text-[20px] font-medium tracking-[-0.02em] text-ink">
                      {name}
                      {level && <span className="text-[14px] font-normal tracking-normal text-ink-muted">({level}</span>}
                    </li>
                  );
                })}
              </ul>
              <Label className="mt-8">Markets served</Label>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">{profile.markets.join(" · ")}</p>
            </div>
          </div>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="-scroll-mt-px border-t border-line py-20 [contain-intrinsic-size:auto_900px] [content-visibility:auto] md:py-32">
          <div className="flex items-baseline gap-3 font-mono text-[11px] text-ink-muted">
            <span className="tracking-[0.08em]">(08)</span>
            <h2 id="contact-title" className="uppercase tracking-[0.16em]">
              Contact
            </h2>
          </div>
          <p className="mt-8 max-w-[16ch] text-balance font-serif text-[clamp(2.9rem,8.4vw,7.5rem)] italic leading-[0.92] tracking-[-0.025em] text-ink">
            {profile.contact.headline}
          </p>
          <p className="mt-8 max-w-[36rem] text-pretty text-[17px] leading-relaxed text-ink/80 md:text-[19px]">{profile.contact.line}</p>
          <p className="mt-6 flex items-start gap-2.5 text-[14px] leading-relaxed text-ink-muted">
            <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rounded-full bg-accent" />
            {profile.availability} · {profile.location}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex max-w-full items-center gap-3 border-b border-white/20 pb-2 text-[clamp(1.35rem,4.6vw,3.25rem)] font-medium tracking-[-0.035em] text-ink transition-colors hover:border-accent"
          >
            <span className="min-w-0 break-all">{profile.email}</span>
            <ArrowIcon dir="up-right" className="size-[0.8em] shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a
              href={site.cvPath}
              download
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f3f3ef] px-5 text-[14px] font-medium text-[#0b0b0a] transition-colors hover:bg-white"
            >
              <ArrowIcon dir="down" className="size-4" />
              Download CV (PDF)
            </a>
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] text-ink transition-colors hover:border-white/45"
              >
                {l.label}
                <ArrowIcon dir="up-right" className="size-4 text-ink-muted" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
            {profile.showPhone && (
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="inline-flex h-11 items-center rounded-full border border-white/20 px-5 font-mono text-[13px] text-ink transition-colors hover:border-white/45"
              >
                {profile.phone}
              </a>
            )}
          </div>
        </section>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 text-[13px] text-ink-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Wordmark brand={site.brand} className="text-[15px] font-medium text-ink" />
            <span aria-hidden="true" className="h-3 w-px bg-line" />
            <span>{site.brandTagline}</span>
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center gap-1 text-ink transition-colors hover:text-accent"
                >
                  {l.label}
                  <ArrowIcon dir="up-right" className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#book" className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent">
            Back to the book
            <ArrowIcon dir="up" className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}
