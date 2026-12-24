import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/ui/BrandGlyph";
import { ArrowIcon } from "@/components/ui/icons";
import { agencies } from "@/content/agencies";
import { offerPrices, offers } from "@/content/offers";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import "./print.css";

export const metadata: Metadata = {
  title: agencies.title,
  description: agencies.description,
  alternates: { canonical: "/agencies" },
  openGraph: {
    type: "website",
    url: "/agencies",
    siteName: site.brand,
    title: agencies.title,
    description: agencies.description,
  },
  twitter: { card: "summary_large_image", title: agencies.title, description: agencies.description },
};

const PRIMARY =
  "inline-flex h-11 items-center gap-2 rounded-full bg-[#f3f3ef] px-5 text-[14px] font-medium text-[#0b0b0a] transition-colors hover:bg-white";
const SECONDARY =
  "inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] text-ink transition-colors hover:border-white/45";
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Partner page for agencies. It also prints as a one-page sheet (print.css, scripts/agencies-pdf.mjs).
export default function AgenciesPage() {
  return (
    <div className="agency min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" prefetch={false} className="min-w-0 rounded-sm text-[17px] font-medium tracking-[-0.02em] text-ink hover:opacity-80">
            <Wordmark brand={site.brand} short={site.shortBrand} />
            <span className="sr-only">, home page</span>
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-1 text-[13px] sm:gap-2">
            <a href="#offers" className="hidden rounded-full px-3 py-2 text-ink-muted transition-colors hover:text-ink sm:inline-flex">
              Offers
            </a>
            <Link href="/#work" prefetch={false} className="rounded-full px-3 py-2 text-ink-muted transition-colors hover:text-ink">
              Work
            </Link>
            <a href="#contact" className="rounded-full px-3 py-2 text-ink transition-colors hover:text-accent">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section className="agency-hero py-16 md:py-24">
          <p className="text-[15px] text-ink-muted">
            <span className="text-ink">{profile.name}</span> · {profile.role} · {profile.location} ({profile.timezone})
          </p>
          <h1 className="mt-6 max-w-[19ch] text-balance text-[clamp(2.3rem,6.4vw,5rem)] font-medium leading-[1] tracking-[-0.04em]">
            A senior Shopify developer your agency can hand tickets to, <em className="font-serif font-normal tracking-[-0.02em] text-accent">under your brand.</em>
          </h1>
          <p className="mt-7 max-w-[42rem] text-pretty text-[17px] leading-[1.5] text-ink/85 md:text-[20px]">{agencies.lead}</p>
          <p className="mt-4 text-[13.5px] leading-relaxed text-ink-muted">{profile.subline}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3 print:hidden">
            <a href={`mailto:${profile.email}?subject=Trial%20ticket`} className={PRIMARY}>
              Send a trial ticket
              <ArrowIcon className="size-4" />
            </a>
            <a href={site.agencyPdfPath} download className="inline-flex h-11 items-center gap-2 px-3 text-[14px] text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink">
              <ArrowIcon dir="down" className="size-4" />
              One-page summary (PDF)
            </a>
          </div>
        </section>

        <div className="agency-flow">
          <Block id="scope" title="What I take on">
            <ul className="agency-grid grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {agencies.scope.map((s) => (
                <Item key={s.title} title={s.title} body={s.body} />
              ))}
            </ul>
          </Block>

          <Block id="how" title="How it works">
            <ol className="agency-grid grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {agencies.steps.map((s, i) => (
                <Item key={s.title} n={i + 1} title={s.title} body={s.body} />
              ))}
            </ol>
          </Block>

          <Block id="promises" title="White-label promises">
            <ul className="space-y-4">
              {agencies.promises.map((p) => (
                <li key={p} className="flex gap-4 border-t border-line pt-4 text-[17px] leading-snug text-ink">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="time-zones" title="Time zones">
            <ul className="agency-grid grid gap-x-10 gap-y-7 md:grid-cols-3">
              {agencies.zones.map((z) => (
                <Item key={z.place} title={z.place} body={z.body} />
              ))}
            </ul>
            <p className="mt-7 text-[15px] leading-relaxed text-ink-muted">{agencies.zonesNote}</p>
          </Block>

          <Block id="offers" title="Ways to work together">
            <ul className="agency-grid grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {offers.map((o) => (
                <li key={o.id} className="flex flex-col border-t border-line pt-5">
                  <p className="agency-kind font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {o.kind} · {o.audience}
                  </p>
                  <h3 className="mt-2.5 text-[19px] font-medium tracking-[-0.015em]">{o.name}</h3>
                  <p className="mt-2 hidden print:block">{o.short}</p>
                  <ul className="mt-3 space-y-1.5 print:hidden">
                    {o.includes.map((line) => (
                      <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                        <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-accent" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-4 text-[14px] text-accent">{offerPrices(o).join(" · ")}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="ai" title="How I use AI">
            <p className="max-w-[44rem] text-[17px] leading-relaxed text-ink/80">
              <strong className="font-medium text-ink">{agencies.ai.title}</strong> {agencies.ai.body}
            </p>
          </Block>

          <Block id="faq" title="Questions agencies ask">
            <dl className="agency-faq divide-y divide-line border-y border-line">
              {agencies.faq.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="text-[17px] font-medium tracking-[-0.01em]">{f.q}</dt>
                  <dd className="mt-2 max-w-[44rem] text-[15px] leading-relaxed text-ink/80">{f.a.join(" ")}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="contact" title="Contact">
            <p className="max-w-[36rem] text-[17px] leading-relaxed text-ink/80">
              Send one small ticket with the store link and what you need. I&rsquo;ll reply with the scope and a price or an hours estimate.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 print:hidden">
              <a href={`mailto:${profile.email}`} className={PRIMARY}>
                {profile.email}
              </a>
              {site.bookingUrl && (
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
                  Book a call
                  <ArrowIcon dir="up-right" className="size-4 text-ink-muted" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
            <p className="hidden print:block">
              <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={`${site.url}/agencies`}>{bare(site.url)}/agencies</a> ·{" "}
              <a href={profile.links.linkedin}>{bare(profile.links.linkedin)}</a>
            </p>
          </Block>
        </div>
      </main>

      <footer className="border-t border-line print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-[13px] text-ink-muted sm:px-6 lg:px-8">
          <span>{site.brand}</span>
          <Link href="/" prefetch={false} className="inline-flex min-h-6 items-center gap-2 text-ink transition-colors hover:text-accent">
            <ArrowIcon dir="left" className="size-4" />
            Back to the portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-8 border-t border-line py-14 md:grid-cols-12 md:py-20">
      <h2 id={`${id}-title`} className="font-serif text-[clamp(2rem,3.4vw,2.8rem)] italic leading-[1] tracking-[-0.015em] md:col-span-4">
        {title}
      </h2>
      <div className="min-w-0 md:col-span-8">{children}</div>
    </section>
  );
}

function Item({ n, title, body }: { n?: number; title: string; body: string }) {
  return (
    <li className="border-t border-line pt-4">
      <h3 className="text-[17px] font-medium tracking-[-0.015em]">
        {n && <span className="mr-3 font-mono text-[11px] text-accent">{n}</span>}
        {title}
      </h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{body}</p>
    </li>
  );
}
