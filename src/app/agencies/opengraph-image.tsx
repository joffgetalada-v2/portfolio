import { profile } from "@/content/profile";
import { OG_SIZE, renderShareImage } from "@/lib/share-image";

export const alt = `${profile.name}, white-label Shopify developer for agencies`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderShareImage(["White-label Shopify developer", "for agencies in the UK, Australia,", "New Zealand and the US."]);
}
