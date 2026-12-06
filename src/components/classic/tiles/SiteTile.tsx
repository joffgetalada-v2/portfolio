import type { CSSProperties } from "react";
import type { Site } from "@/content/projects";
import { BrowserWindow } from "./BrowserWindow";
import { ShotImage } from "./ShotImage";
import { TileBackdrop, TileShell, type TileInfo } from "./TileShell";

// Gallery tiles share one dark ground; the accent comes from each brand.
const GROUND = { bg: "#121211", ink: "#ededea" };

// Window widths for next/image: four columns from lg (1152px page, 2 x 32px padding, 3 x 24px gaps),
// three from md, two below, each minus the window inset (2 x 16px, 2 x 12px on phones).
const SIZES =
  "(min-width: 1152px) 222px, (min-width: 1024px) calc(25vw - 66px), (min-width: 768px) calc(33vw - 64px), (min-width: 640px) calc(50vw - 68px), calc(50vw - 48px)";

// As in TileStage, the window runs CROP px past the tile's bottom edge.
const CROP = 20;

// Compact window on the brand's ground. The preview scrolls while its card is hovered or focused.
export function SiteTile({ site }: { site: Site }) {
  const tile: TileInfo = {
    title: site.name,
    platform: site.platform,
    palette: { ...GROUND, accent: site.accent },
    shots: [site.shot],
  };
  return (
    <TileShell tile={tile} ratio="aspect-[4/3]">
      <TileBackdrop />
      <div
        style={{ "--wt-crop": `${CROP}px`, bottom: -CROP } as CSSProperties}
        className="absolute inset-x-3 top-3 sm:inset-x-4 sm:top-4"
      >
        <BrowserWindow address={site.shot.site} leg="11s" compact still className="absolute inset-0">
          <ShotImage shot={site.shot} sizes={SIZES} />
        </BrowserWindow>
      </div>
    </TileShell>
  );
}
