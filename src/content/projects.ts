import { caseStudies } from "./case-studies";
import { shot, workById, type SiteShot } from "./profile";

// Project cards and site galleries on the classic page. Fill unknowns (null) only with confirmed facts.

export type Category = "shopify" | "wordpress" | "react";

// Page order, tabs and anchors all follow this list.
export const CATEGORIES: { id: Category; label: string; short: string }[] = [
  { id: "shopify", label: "Shopify / Shopify Plus", short: "Shopify" },
  { id: "wordpress", label: "WordPress / WooCommerce", short: "WordPress" },
  { id: "react", label: "React / Next.js", short: "React" },
];

export const SHOPIFY_TAGS = [
  "New build (free theme)",
  "Free → premium theme migration",
  "Premium theme revamp",
  "Theme customization",
  "Shopify Plus",
  "Speed optimization",
  "App integration",
  "Platform migration",
] as const;
export type ShopifyTag = (typeof SHOPIFY_TAGS)[number];

export interface Project {
  id: string;
  name: string;
  // Brand name, or "Confidential (NDA)".
  client: string;
  country: string | null;
  platform: string;
  category: Category;
  // Shopify only.
  subTags: ShopifyTag[];
  year: string | null;
  // What I did, 1–2 lines.
  scope: string;
  stack: string[];
  // Why it matters to the business: purpose, not a measured result.
  value: string | null;
  // Metric if there is one, otherwise a qualitative outcome. null when not confirmed.
  result: string | null;
  link: string | null;
  // Live-site captures; empty when there are none.
  screenshots: SiteShot[];
  // Tile colours.
  palette: { bg: string; ink: string; accent: string };
}

export const projects: Project[] = [
  // ---- Shopify / Shopify Plus ----
  {
    id: "timex",
    name: "Timex & Guess Watches",
    client: "Timex Group · TMX Philippines Inc.",
    country: null, // multi-market
    platform: "Salesforce Commerce Cloud (Demandware) · Shopify",
    category: "shopify",
    subTags: [],
    year: "2018–2024",
    scope: "Multi-market storefronts on SFCC and Shopify: product pages, navigation, content modules, checkout-related UI, and Core Web Vitals.",
    stack: ["Salesforce Commerce Cloud (Demandware)", "Shopify", "Liquid", "JavaScript", "SASS", "Lighthouse", "GTmetrix", "Jira"],
    value: "Product pages, navigation, and checkout-related screens are where shoppers decide to buy, so changes were checked before release.",
    result: caseStudies.timex?.result ?? null,
    link: "https://timex.com",
    screenshots: [shot("timex", "timex.com"), shot("guess", "guesswatches.com")],
    palette: { bg: "#0d1b2a", ink: "#f4efe6", accent: "#c9a227" },
  },
  {
    id: "malbon",
    name: "Malbon Golf / Buckets Club",
    client: "Malbon Golf",
    country: null, // TODO
    platform: "Shopify Plus",
    category: "shopify",
    // Shopify Plus is the platform above, so it isn't repeated here.
    subTags: ["Speed optimization"],
    year: null, // TODO
    scope: "Front-end enhancements, mobile improvements, performance work, and ongoing production support.",
    stack: ["Shopify Plus", "Liquid", "JavaScript", "CSS3/SASS"],
    value: "Mobile and speed work serve shoppers on phones, and ongoing support gives the brand a developer who already knows the store.",
    result: null, // TODO
    link: "https://malbon.com",
    screenshots: [shot("malbon", "malbon.com")],
    palette: { bg: "#1f3b2d", ink: "#f2ede0", accent: "#e4572e" },
  },
  {
    id: "atomic",
    name: "Atomic Golf",
    client: "Atomic Golf",
    country: null, // TODO
    platform: "Shopify",
    category: "shopify",
    subTags: ["Platform migration"],
    year: null, // TODO
    scope: "Moved marketing content from Framer to Shopify, built reusable Liquid sections and responsive landing pages for faster campaign delivery.",
    stack: ["Shopify", "Liquid", "Responsive design"],
    value: "Campaign pages moved into Shopify from a separate Framer site, and reusable sections let new landing pages go up faster.",
    result: caseStudies.atomic?.result ?? null,
    link: "https://atomicgolf.com",
    screenshots: [shot("atomicgolf", "atomicgolf.com")],
    palette: { bg: "#f2f0ea", ink: "#111111", accent: "#ff4f1f" },
  },
  {
    id: "gameology",
    name: "Gameology",
    client: "Gameology",
    country: "Australia",
    platform: "Shopify",
    category: "shopify",
    subTags: ["Theme customization"],
    year: null, // TODO
    scope: "Theme customization: custom sections, templates, and front-end changes on the existing theme.",
    stack: ["Shopify", "Liquid"],
    value: "Custom sections and templates on the existing theme give the store new layouts without paying for a full rebuild.",
    result: null, // TODO
    link: "https://www.gameology.com.au",
    screenshots: [shot("gameology", "gameology.com.au")],
    palette: workById.gameology.palette,
  },
  {
    id: "dashcamsrus",
    name: "Dash Cams R Us",
    client: "Dash Cams R Us",
    country: "Australia",
    platform: "Shopify",
    category: "shopify",
    subTags: [], // TODO: type of work
    year: null, // TODO
    scope: "Shopify store with custom templates and a mega menu.",
    stack: ["Shopify", "Liquid"],
    value: "A mega menu and custom templates shorten the path from the homepage to the right dash cam.",
    result: null, // TODO
    link: "https://dashcamsrus.com.au",
    screenshots: [shot("dashcamsrus", "dashcamsrus.com.au")],
    palette: workById.dashcamsrus.palette,
  },

  // ---- WordPress / WooCommerce ----
  {
    id: "artisan",
    name: "The Artisan Collective",
    client: "The Artisan Collective",
    country: null, // TODO
    platform: "WordPress · WooCommerce",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Led a full storefront rebuild on WordPress and WooCommerce, with product and content transfer.",
    stack: ["WordPress", "WooCommerce", "PHP", "Technical SEO", "Data migration"],
    value: "Preserving SEO through the rebuild protects the Google traffic the store had already earned.",
    result: caseStudies.artisan?.result ?? null,
    link: null, // TODO
    screenshots: [],
    palette: { bg: "#efe6d8", ink: "#2b211a", accent: "#a4532f" },
  },
  {
    id: "city-mazda",
    name: "City Mazda",
    client: "City Mazda",
    country: "Australia",
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Dealer website and campaign landing pages.",
    stack: ["WordPress"],
    value: "Campaign landing pages give each promotion one clear page to send visitors to, instead of the home page.",
    result: null, // TODO
    link: "https://www.citymazda.com.au",
    screenshots: [shot("citymazda", "citymazda.com.au")],
    palette: workById["city-mazda"].palette,
  },
  {
    id: "cega",
    name: "Cega",
    client: "Cega",
    country: null, // TODO
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Main developer for the website.",
    stack: ["WordPress", "PHP", "MySQL", "HTML", "CSS"],
    value: "One main developer means one person who knows the whole site and how its parts fit together.",
    result: null, // TODO
    link: "https://www.cega-jp.com",
    screenshots: [shot("cega", "cega-jp.com")],
    palette: { bg: "#f3f1ec", ink: "#1a1a1a", accent: "#c8102e" },
  },
  {
    id: "yoshinoya",
    name: "Yoshinoya",
    client: "Yoshinoya",
    country: null, // TODO
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Developed the website from the ground up at Monstar Lab Cebu.",
    stack: ["WordPress", "PHP", "MySQL", "JavaScript"],
    value: "Built from the ground up, so the site fits the brand instead of a stock template.",
    result: null, // TODO
    link: "https://www.yoshinoya.com",
    screenshots: [shot("yoshinoya", "yoshinoya.com")],
    palette: { bg: "#f4efe6", ink: "#1d1a16", accent: "#e8730c" },
  },
  {
    id: "nuat-thai",
    name: "Nuat Thai Spa",
    client: "Nuat Thai Spa",
    country: "Philippines",
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Main developer for the responsive website, built at Monstar Lab Cebu.",
    stack: ["WordPress", "PHP", "MySQL", "Bootstrap 3"],
    value: "A responsive site lets customers find the spa and its services as easily on a phone as on a desktop.",
    result: null, // TODO
    link: "https://cebu-massage-spa.com",
    screenshots: [shot("nuat-thai", "cebu-massage-spa.com")],
    palette: { bg: "#efe8dc", ink: "#2a2118", accent: "#8a6a3b" },
  },
  {
    id: "qqenglish",
    name: "QQEnglish",
    client: "QQEnglish",
    country: null, // TODO
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Maintained the websites, fixed bugs, and built new pages and functionality.",
    stack: ["WordPress", "PHP", "MySQL", "HTML", "CSS", "jQuery"],
    value: "Ongoing bug fixes plus new pages and functionality keep the sites working and up to date.",
    result: null, // TODO
    link: "https://qqenglish.jp",
    screenshots: [shot("qqenglish", "qqenglish.jp")],
    palette: { bg: "#f2f5fa", ink: "#14213d", accent: "#e63946" },
  },
  {
    id: "appstars",
    name: "Appstars",
    client: "Appstars",
    country: null, // TODO
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Maintained the websites, fixed bugs, and built new pages and functionality.",
    stack: ["WordPress", "PHP", "MySQL", "Bootstrap 3"],
    value: "One developer handling bug fixes, new pages, and new features keeps the live sites current without a rebuild.",
    result: null, // TODO
    link: "https://www.appstars.io",
    screenshots: [shot("appstars", "appstars.io")],
    palette: { bg: "#0f172a", ink: "#e2e8f0", accent: "#38bdf8" },
  },
  {
    id: "rusty-wallace",
    name: "Rusty Wallace Chevrolet",
    client: "Rusty Wallace Chevrolet",
    country: null, // TODO
    platform: "WordPress",
    category: "wordpress",
    subTags: [],
    year: null, // TODO
    scope: "Maintained the website and updated content and the blog.",
    stack: ["WordPress", "Bootstrap 3", "HTML", "CSS", "jQuery"],
    value: "Keeping content and the blog current shows visitors the dealership is active and up to date.",
    result: null, // TODO
    link: "https://rustywallacechevrolet.com",
    screenshots: [], // no capture: the live site blocks automated browsers
    palette: { bg: "#111418", ink: "#f1f3f5", accent: "#d4a017" },
  },

  // ---- React / Next.js ----
  {
    id: "ev360",
    name: "EV360",
    client: "EV360",
    country: "Australia",
    platform: "Next.js",
    category: "react",
    subTags: [],
    year: null, // TODO
    scope: "Next.js site for an independent EV battery health-check service, with online booking.",
    stack: ["React", "Next.js"],
    value: "Online booking lets customers book a battery health check without a phone call.",
    result: null, // TODO
    link: "https://ev360.com.au",
    screenshots: [shot("ev360", "ev360.com.au")],
    palette: { bg: "#0b1220", ink: "#e8eefc", accent: "#61dafb" },
  },
  {
    id: "finevu",
    name: "FineVu Australia",
    client: "FineVu Australia",
    country: "Australia",
    platform: "Next.js",
    category: "react",
    subTags: [],
    year: null, // TODO
    scope: "Product site for a dash cam brand: front and rear dash cams, product pages, and warranty information.",
    stack: ["React", "Next.js"],
    value: "Product and warranty pages answer the questions buyers have before choosing a dash cam.",
    result: null, // TODO
    link: "https://www.finevuaustralia.com.au",
    screenshots: [shot("finevu", "finevuaustralia.com.au")],
    palette: { bg: "#111014", ink: "#f2f0f5", accent: "#f08a24" },
  },
  {
    id: "sulitscan",
    name: "SulitScan PH",
    client: "Personal project",
    country: "Philippines",
    platform: "Next.js",
    category: "react",
    subTags: [],
    year: null, // TODO
    scope: "Curated Shopee PH and Sephora PH deals with buyer notes, fake-discount checks, and shopping guides.",
    stack: ["React", "Next.js"],
    value: "Fake-discount checks and buyer notes give shoppers a reason to trust the deals listed.",
    result: null, // TODO
    link: "https://sulitscan.com",
    screenshots: [shot("sulitscan", "sulitscan.com")],
    palette: { bg: "#f2efe7", ink: "#151513", accent: "#16a34a" },
  },
  {
    id: "importtax",
    name: "ImportTax PH",
    client: "Personal project",
    country: "Philippines",
    platform: "Next.js",
    category: "react",
    subTags: [],
    year: null, // TODO
    scope: "Free calculator for Philippine customs duty and 12% VAT on international orders.",
    stack: ["React", "Next.js"],
    value: "Shoppers can estimate duty and 12% VAT before ordering from abroad, so the final cost is not a surprise.",
    result: null, // TODO
    link: "https://importtaxph.com",
    screenshots: [shot("importtax", "importtaxph.com")],
    palette: { bg: "#0f1115", ink: "#eef0f4", accent: "#f59e0b" },
  },
];

// Smaller sites, shown as a compact gallery under each platform's case studies. Names, places and the
// one-line descriptions come from each live site; nothing here says what I did on it.
export interface Site {
  id: string;
  name: string;
  category: Category;
  // What the business does, in a few words.
  about: string;
  platform: string;
  place: string | null;
  link: string;
  shot: SiteShot;
  // Tile accent, from the brand.
  accent: string;
  // An unofficial redesign of a real business's site, labelled as a concept on the site itself.
  concept?: boolean;
  // A build for a fictional business, made as a portfolio demo and labelled as one on the site itself.
  demo?: boolean;
}

// Gallery captures are smaller than the case-study ones: the tiles are about a quarter of the row.
const siteShot = (name: string, site: string, height = 2000): SiteShot => ({
  src: `/works/sites/${name}.webp`,
  site,
  width: 800,
  height,
});

// Heading and note above each platform's gallery.
export const GALLERY: Record<Category, { title: string; note: string }> = {
  shopify: {
    title: "More Shopify stores",
    note: "More live stores I’ve worked on, including furniture and mattress retailers across the US.",
  },
  wordpress: {
    title: "More WordPress sites",
    note: "More live sites I’ve worked on, mostly for Australian businesses.",
  },
  react: {
    title: "More builds and concepts",
    note: "A Next.js site for a childcare centre, a Django booking demo for a fictional dental clinic, and concepts: unofficial redesigns of local business sites, each labelled as a concept on the site itself.",
  },
};

export const sites: Site[] = [
  // ---- Shopify ----
  {
    id: "eva",
    name: "Eva",
    category: "shopify",
    about: "Furniture, mattresses and linen, with showrooms in Sydney and Melbourne.",
    platform: "Shopify",
    place: "Australia",
    link: "https://eva.com.au",
    shot: siteShot("eva", "eva.com.au"),
    accent: "#6f9a6a",
  },
  {
    id: "coastcycles",
    name: "Coast Cycles",
    category: "shopify",
    about: "Makers of the Buzzraw, a mini fat bike built as an unconventional commuter.",
    platform: "Shopify",
    place: null,
    link: "https://coastcycles.com",
    shot: siteShot("coastcycles", "coastcycles.com"),
    accent: "#cfc8bb",
  },
  {
    id: "garzafurniture",
    name: "Garza Furniture",
    category: "shopify",
    about: "Furniture and mattress store with more than one location.",
    platform: "Shopify",
    place: "Corpus Christi, TX",
    link: "https://www.garzafurniture.com",
    shot: siteShot("garzafurniture", "garzafurniture.com"),
    accent: "#f0603f",
  },
  {
    id: "michaelshome",
    name: "Michael’s Home",
    category: "shopify",
    about: "Family-owned furniture and mattress store.",
    platform: "Shopify",
    place: "Portland, OR",
    link: "https://michaelshome.com",
    shot: siteShot("michaelshome", "michaelshome.com"),
    accent: "#8fb3e8",
  },
  {
    id: "hottubfamily",
    name: "Hot Tub Family",
    category: "shopify",
    about: "Hot tubs, swim spas, saunas and patio furniture.",
    platform: "Shopify",
    place: "Sacramento, CA",
    link: "https://shop.hottubfamily.com",
    shot: siteShot("hottubfamily", "shop.hottubfamily.com"),
    accent: "#2a86cf",
  },
  {
    id: "rattanshack",
    name: "All Weather Patio & Rattan Shack",
    category: "shopify",
    about: "Outdoor and tropical furniture at discount prices.",
    platform: "Shopify",
    place: "Miami, FL",
    link: "https://rattanshack.com",
    shot: siteShot("rattanshack", "rattanshack.com"),
    accent: "#3f73d8",
  },
  {
    id: "bwotx",
    name: "BWO Furniture & Mattress",
    category: "shopify",
    about: "Furniture and mattress store.",
    platform: "Shopify",
    place: "San Antonio, TX",
    link: "https://bwotx.com",
    shot: siteShot("bwotx", "bwotx.com"),
    accent: "#4a6fd6",
  },
  {
    id: "citysleepfurniture",
    name: "City Sleep Furniture",
    category: "shopify",
    about: "Family-owned furniture store serving the South Bay since 2012.",
    platform: "Shopify",
    place: "San Jose, CA",
    link: "https://citysleepfurniture.com",
    shot: siteShot("citysleepfurniture", "citysleepfurniture.com"),
    accent: "#a3ad45",
  },
  {
    id: "furnishchicago",
    name: "FurnishChicago",
    category: "shopify",
    about: "Online furniture store.",
    platform: "Shopify",
    place: "Chicago, IL",
    link: "https://www.furnishchicago.com",
    shot: siteShot("furnishchicago", "furnishchicago.com"),
    accent: "#ccb484",
  },
  {
    id: "shoptheos",
    name: "Theo’s Mattress & Furniture",
    category: "shopify",
    about: "Factory-direct mattresses and furniture.",
    platform: "Shopify",
    place: "Columbus, OH",
    link: "https://shoptheos.com",
    shot: siteShot("shoptheos", "shoptheos.com"),
    accent: "#d4283c",
  },
  {
    id: "tappfurn",
    name: "Tappahannock Furniture Store",
    category: "shopify",
    about: "Home furnishings for a range of styles and budgets.",
    platform: "Shopify",
    place: "Tappahannock, VA",
    link: "https://tappfurn.com",
    shot: siteShot("tappfurn", "tappfurn.com"),
    accent: "#e0393e",
  },
  {
    id: "kingdomfurniturenc",
    name: "Kingdom Furniture Outlet",
    category: "shopify",
    about: "Living room, dining room and bedroom furniture.",
    platform: "Shopify",
    place: "Raleigh, NC",
    link: "https://kingdomfurniturenc.com",
    shot: siteShot("kingdomfurniturenc", "kingdomfurniturenc.com"),
    accent: "#e46c3c",
  },
  {
    id: "carlsfurnituregc",
    name: "Carl’s Furniture",
    category: "shopify",
    about: "New and used furniture, from the living room to the bedroom.",
    platform: "Shopify",
    place: "Garden City, KS",
    link: "https://carlsfurnituregc.com",
    shot: siteShot("carlsfurnituregc", "carlsfurnituregc.com"),
    accent: "#d9c46a",
  },
  {
    id: "hearthandtimberfurniture",
    name: "Hearth & Timber Furniture Co.",
    category: "shopify",
    about: "Locally owned furniture and appliance store.",
    platform: "Shopify",
    place: "Ebensburg, PA",
    link: "https://hearthandtimberfurniture.com",
    shot: siteShot("hearthandtimberfurniture", "hearthandtimberfurniture.com"),
    accent: "#6f9a4a",
  },
  {
    id: "plourdefurniturecompany",
    name: "Plourde Furniture Co.",
    category: "shopify",
    about: "Furniture and mattresses from brands like Ashley and La-Z-Boy.",
    platform: "Shopify",
    place: "Caribou, ME",
    link: "https://plourdefurniturecompany.com",
    shot: siteShot("plourdefurniturecompany", "plourdefurniturecompany.com"),
    accent: "#b0805a",
  },

  // ---- WordPress ----
  {
    id: "ronkaufman",
    name: "Ron Kaufman",
    category: "wordpress",
    about: "Keynote speaker and author on building a service culture.",
    platform: "WordPress",
    place: null,
    link: "https://www.ronkaufman.com",
    shot: siteShot("ronkaufman", "ronkaufman.com"),
    accent: "#e8743b",
  },
  {
    id: "gjgardner",
    name: "G.J. Gardner Homes",
    category: "wordpress",
    about: "Home builder with more than 40 years in the business.",
    platform: "WordPress",
    place: "Australia",
    link: "https://www.gjgardner.com.au",
    shot: siteShot("gjgardner", "gjgardner.com.au"),
    accent: "#3d7cc9",
  },
  {
    id: "footlogics",
    name: "Footlogics USA",
    category: "wordpress",
    about: "Podiatrist-developed orthotic insoles and arch-support footwear.",
    platform: "WordPress",
    place: "United States",
    link: "https://footlogics-orthotics.com",
    shot: siteShot("footlogics", "footlogics-orthotics.com"),
    accent: "#1f8fd6",
  },
  {
    id: "tintacar",
    name: "Tint a Car",
    category: "wordpress",
    about: "Window tinting for cars, homes and offices.",
    platform: "WordPress",
    place: "Australia",
    link: "https://tintacar.com.au",
    shot: siteShot("tintacar", "tintacar.com.au"),
    accent: "#e4b40c",
  },
  {
    id: "paragonfilms",
    name: "Paragon Architectural Film Solutions",
    category: "wordpress",
    about: "Architectural window films, from a 3M Platinum Select Partner.",
    platform: "WordPress",
    place: "Australia",
    link: "https://paragonfilms.com.au",
    shot: siteShot("paragonfilms", "paragonfilms.com.au"),
    accent: "#b08d57",
  },
  {
    id: "schmickclub",
    name: "Schmick",
    category: "wordpress",
    about: "Scratch and dent repairs, with a membership option.",
    platform: "WordPress",
    place: "Australia",
    link: "https://schmickclub.com",
    shot: siteShot("schmickclub", "schmickclub.com", 1879),
    accent: "#2a6fd1",
  },
  {
    id: "mepfilms",
    name: "MEP Films",
    category: "wordpress",
    about: "Window and automotive film supplier.",
    platform: "WordPress",
    place: "Australia & New Zealand",
    link: "https://mepfilms.com",
    shot: siteShot("mepfilms", "mepfilms.com"),
    accent: "#d9363e",
  },
  {
    id: "llumarfilms",
    name: "LLumar Window Films Australia",
    category: "wordpress",
    about: "Window films and paint protection film, with a local installer finder.",
    platform: "WordPress",
    place: "Australia",
    link: "https://llumarfilms.com.au",
    shot: siteShot("llumarfilms", "llumarfilms.com.au", 1938),
    accent: "#d6302f",
  },

  // ---- React / Next.js, the Django demo, then concepts ----
  {
    id: "brixtons",
    name: "Brixton’s Little Haven",
    category: "react",
    about: "Indoor playgroup, childcare and pre-K for children up to 13.",
    platform: "Next.js",
    place: "Lapu-Lapu City, PH",
    link: "https://brixtonslittlehaven.vercel.app",
    shot: siteShot("brixtons", "brixtonslittlehaven.vercel.app"),
    accent: "#f08a6c",
  },
  {
    id: "ivory-oak-dental",
    name: "Ivory & Oak Dental",
    category: "react",
    about: "Fictional clinic with live online booking and a staff dashboard.",
    platform: "Django",
    place: null,
    link: "https://ivory-oak-dental-taupe.vercel.app",
    shot: siteShot("ivory-oak-dental", "ivory-oak-dental-taupe.vercel.app"),
    accent: "#3f8a72",
    demo: true,
  },
  {
    id: "stafford-auto-air",
    name: "Stafford Auto Air & Electrics",
    category: "react",
    about: "Auto electrical and air-con specialists.",
    platform: "HTML/CSS",
    place: "Stafford, Brisbane",
    link: "https://stafford-auto-air.vercel.app",
    shot: siteShot("stafford-auto-air", "stafford-auto-air.vercel.app"),
    accent: "#f5c518",
    concept: true,
  },
  {
    id: "advanced-accident",
    name: "Advanced Auto Accident Repair Centre",
    category: "react",
    about: "Family-owned smash repairer.",
    platform: "HTML/CSS",
    place: "Albion, Brisbane",
    link: "https://advanced-accident-albion.vercel.app",
    shot: siteShot("advanced-accident", "advanced-accident-albion.vercel.app"),
    accent: "#b05cb0",
    concept: true,
  },
  {
    id: "halo-luxury",
    name: "HALO Experience Luxury",
    category: "react",
    about: "European car servicing and repairs.",
    platform: "HTML/CSS",
    place: "Albion, Brisbane",
    link: "https://halo-luxury-albion.vercel.app",
    shot: siteShot("halo-luxury", "halo-luxury-albion.vercel.app"),
    accent: "#cc9c54",
    concept: true,
  },
  {
    id: "it-mechanical",
    name: "IT Mechanical",
    category: "react",
    about: "Servicing, roadworthies and performance upgrades.",
    platform: "HTML/CSS",
    place: "Salisbury, Brisbane",
    link: "https://it-mechanical-salisbury.vercel.app",
    shot: siteShot("it-mechanical", "it-mechanical-salisbury.vercel.app"),
    accent: "#e42424",
    concept: true,
  },
  {
    id: "superior-automotive",
    name: "Superior Automotive",
    category: "react",
    about: "European car specialists, established in 1985.",
    platform: "HTML/CSS",
    place: "Albion, Brisbane",
    link: "https://earn-extra-superior-automotive-albi.vercel.app",
    shot: siteShot("superior-automotive", "earn-extra-superior-automotive-albi.vercel.app"),
    accent: "#e6b422",
    concept: true,
  },
];

export const projectsIn = (category: Category) => projects.filter((p) => p.category === category);
export const sitesIn = (category: Category) => sites.filter((s) => s.category === category);
export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<string, Project | undefined>;
// In-page anchor of a project card.
export const projectAnchor = (id: string) => `project-${id}`;
