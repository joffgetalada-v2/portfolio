// Offers on /agencies and, in short, on the home page.
// Fill in price (e.g. "US$450" or "From US$900 / month"). While it is empty the site says "Ask for a quote".

export interface Offer {
  id: string;
  name: string;
  // Who it is mainly for.
  audience: "Agencies" | "Brands & agencies";
  kind: "Trial" | "Retainer" | "Fixed price" | "Care plan";
  // One line for the home page.
  short: string;
  // What is included, for /agencies.
  includes: string[];
  // Shown as separate tiers when set, each with its own price.
  tiers?: { name: string; price: string }[];
  price: string;
}

export const NO_PRICE = "Ask for a quote";

export const offers: Offer[] = [
  {
    id: "trial-ticket",
    name: "Trial ticket",
    audience: "Agencies",
    kind: "Trial",
    short: "One small, well-defined task at a fixed price, so you can check my quality first.",
    includes: ["One small, well-defined task", "Fixed price agreed before I start", "A low-risk way to check my quality first"],
    price: "",
  },
  {
    id: "dev-retainer",
    name: "Monthly dev retainer",
    audience: "Agencies",
    kind: "Retainer",
    short: "A block of hours each month with a priority queue, white-label.",
    includes: ["A block of hours each month, e.g. 20 or 40", "Priority queue", "1–2 business day turnaround on small tickets", "White-label"],
    price: "",
  },
  {
    id: "fix-pack",
    name: "Shopify Fix Pack",
    audience: "Brands & agencies",
    kind: "Fixed price",
    short: "Up to 5 small fixes or changes, delivered in about 2 business days.",
    includes: ["Up to 5 small fixes or changes, each about 1 hour or less", "Done on a preview theme", "QA on mobile and desktop", "Delivered in about 2 business days"],
    price: "",
  },
  {
    id: "speed-sprint",
    name: "Speed Sprint",
    audience: "Brands & agencies",
    kind: "Fixed price",
    short: "Speed audit of your key templates, the top fixes built, and a before/after report.",
    includes: [
      "Audit of home, collection and product templates with PageSpeed Insights and Chrome UX Report field data",
      "Prioritized fix list",
      "Top fixes built on a preview theme",
      "Before/after report with real measurements",
    ],
    price: "",
  },
  {
    id: "tracking-audit",
    name: "Tracking Audit + Fix",
    audience: "Brands & agencies",
    kind: "Fixed price",
    short: "GA4, Google Tag Manager and Meta Pixel events checked and fixed across the purchase funnel.",
    includes: [
      "GA4, Google Tag Manager and Meta Pixel events checked: view item, add to cart, begin checkout, purchase",
      "Missing or duplicate events fixed",
      "Verified with Tag Assistant and GA4 DebugView",
      "Short written report",
    ],
    price: "",
  },
  {
    id: "wordpress-care",
    name: "WordPress care plans",
    audience: "Brands & agencies",
    kind: "Care plan",
    short: "Tested updates, daily off-site backups, monitoring and a monthly report.",
    includes: [
      "Tested updates and daily off-site backups",
      "Uptime monitoring and security checks",
      "Monthly report",
      "Standard and Pro: a few hours of small edits each month",
    ],
    tiers: [
      { name: "Basic", price: "" },
      { name: "Standard", price: "" },
      { name: "Pro", price: "" },
    ],
    price: "",
  },
];

export const priceLabel = (price: string) => price.trim() || NO_PRICE;

// One label when no tier has a price yet, otherwise one per tier.
export function offerPrices(o: Offer): string[] {
  if (!o.tiers) return [priceLabel(o.price)];
  if (o.tiers.every((t) => !t.price.trim())) return [NO_PRICE];
  return o.tiers.map((t) => `${t.name}: ${priceLabel(t.price)}`);
}
