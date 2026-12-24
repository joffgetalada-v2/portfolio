import Link from "next/link";
import { offerPrices, offers } from "@/content/offers";
import { ArrowIcon } from "@/components/ui/icons";

// Short version of the offers; /agencies has the full one.
export function OffersShort() {
  return (
    <div className="mt-20 md:mt-24">
      <h3 className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">Ways to start</h3>
      <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((o) => (
          <li key={o.id} className="flex flex-col border-t border-line pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              {o.kind} · {o.audience}
            </p>
            <h4 className="mt-2.5 text-[18px] font-medium tracking-[-0.015em] text-ink">{o.name}</h4>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink/75">{o.short}</p>
            <p className="mt-auto pt-3 text-[13.5px] text-accent">{offerPrices(o).join(" · ")}</p>
          </li>
        ))}
      </ul>
      <Link
        href="/agencies#offers"
        prefetch={false}
        className="mt-10 inline-flex min-h-6 items-center gap-2 text-[14.5px] text-ink underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
      >
        See what each one includes
        <ArrowIcon className="size-4 text-accent" />
      </Link>
    </div>
  );
}
