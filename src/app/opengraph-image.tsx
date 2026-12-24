import { profile } from "@/content/profile";
import { OG_SIZE, renderShareImage } from "@/lib/share-image";

export const alt = `${profile.name}, ${profile.headline} for agencies and brands`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderShareImage(["White-label Shopify Plus developer", "for agencies, and a hands-on fixer", "for brands."]);
}
