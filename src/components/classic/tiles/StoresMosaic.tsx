import type { CSSProperties } from "react";
import Image from "next/image";
import { storeThumbs, type StoreThumb } from "@/content/stores";
import { TileChip, TileMeta, TileShell, type TileInfo } from "./TileShell";

// Wall of store home pages in slowly drifting columns. Every store appears once.
const COLUMNS = [
  { dur: "46s", dir: "up" },
  { dur: "38s", dir: "down" },
  { dur: "50s", dir: "up" },
  { dur: "42s", dir: "down" },
] as const;

export function StoresMosaic({ tile, className }: { tile: TileInfo; className?: string }) {
  const columns = COLUMNS.map((_, ci) => storeThumbs.filter((_, i) => i % COLUMNS.length === ci));
  const [big, ...rest] = tile.title.split(" ");
  const plus = big.endsWith("+");
  const figure = plus ? big.slice(0, -1) : big;

  return (
    <TileShell tile={tile} className={className}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="wt-wall absolute -inset-x-[16%] -inset-y-[36%] flex rotate-[-10deg] items-center gap-[2%]">
          {COLUMNS.map((col, ci) => (
            <div key={ci} className="wt-drift min-w-0 flex-1" data-dir={col.dir} style={{ "--wt-dur": col.dur } as CSSProperties}>
              {columns[ci].map((store) => (
                <StoreCard key={store.domain} store={store} />
              ))}
            </div>
          ))}
        </div>
        {/* Scrims for text legibility */}
        <span className="absolute inset-x-0 top-0 h-[30%] bg-linear-to-b from-[#111111] via-[#111111]/70 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-t from-[#111111]/85 to-transparent" />
        <span className="absolute inset-0 bg-[radial-gradient(110%_85%_at_0%_100%,#111111_16%,rgba(17,17,17,0.8)_40%,transparent_70%)]" />
      </div>

      <TileMeta tile={tile} />

      {/* Shared row so a narrow tile wraps the label instead of running it under the chip. */}
      <div aria-hidden="true" className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
        <div className="min-w-0">
          <p className="font-display text-[clamp(3.6rem,8.4vw,5.6rem)] leading-[0.82] tracking-[0.005em]">
            {figure}
            {plus && <span className="text-[var(--wt-accent)]">+</span>}
          </p>
          <p className="mt-2.5 flex items-start gap-2 font-mono text-[9.5px] uppercase leading-[1.3] tracking-[0.16em] opacity-85 sm:text-[10px]">
            <span className="mt-[0.5em] h-[3px] w-4 shrink-0 bg-[var(--wt-accent)]" />
            {rest.join(" ")}
          </p>
        </div>

        <TileChip place="flow">
          <span className="font-mono text-[8.5px] uppercase leading-[1.45] tracking-[0.14em] opacity-80 sm:text-[9px]">
            Store home pages
            <br />
            I&rsquo;ve worked on
          </span>
        </TileChip>
      </div>

      <figcaption className="sr-only">Home pages of Shopify stores I have worked on</figcaption>
    </TileShell>
  );
}

// Styled by .wt-card in globals.css.
function StoreCard({ store }: { store: StoreThumb }) {
  return (
    <div className="wt-card">
      <Image
        src={store.src}
        alt={`${store.domain} home page`}
        width={320}
        height={200}
        // Already sized for the ~140px columns. A srcset per card would add ~100 KB to the page HTML.
        unoptimized
        loading="lazy"
        draggable={false}
      />
    </div>
  );
}
