// Case-study text shared by the classic page cards and the book's dialog.
// result: a number only from the CV or data/crux, with its source. Otherwise plain words, or null.
// Open questions are in CASE-STUDY-QUESTIONS.md.

export interface CaseStudy {
  problem: string;
  did: string[];
  result: string | null;
}

export const caseStudies: Partial<Record<string, CaseStudy>> = {
  timex: {
    problem: "Watch storefronts in several markets had to stay fast, stable and easy to shop while product, design and marketing teams kept shipping changes.",
    did: [
      "As part of the e-commerce team, built and maintained storefront code on Shopify and Salesforce Commerce Cloud.",
      "Refined product pages, navigation, content modules and checkout-related screens with product, design, marketing and QA.",
      "Checked speed before deployment with Lighthouse and GTmetrix, and optimized front-end assets.",
      "Documented development procedures and standardized quality checks in Jira.",
    ],
    result: "Fewer recurring storefront defects, through documented procedures and standard quality checks. This was team work.",
  },
  malbon: {
    problem: "The Shopify Plus storefront needed better mobile pages, speed work and ongoing production support.",
    did: ["Made front-end and mobile enhancements.", "Worked on page speed.", "Handled ongoing production support."],
    result: null,
  },
  atomic: {
    problem: "Marketing content lived in Framer, separate from the Shopify store.",
    did: ["Moved the marketing content from Framer to Shopify.", "Built reusable Liquid sections.", "Built responsive landing pages from those sections."],
    result: "Campaign pages are now built from reusable Shopify sections instead of Framer.",
  },
  artisan: {
    problem: "The store needed a full rebuild without losing its products, its content or the search traffic it had already earned.",
    did: ["Led the full storefront rebuild on WordPress and WooCommerce.", "Moved products and content to the new store.", "Planned the move to preserve SEO."],
    result: "Products and content moved to the new storefront, with SEO preserved.",
  },
};

// Anonymous on purpose: no client name, platform claims or screenshots.
export const trackingStudy = {
  title: "Two Google tags, one real container",
  client: "Confidential client",
  platform: "GA4 · Google Tag Manager",
  problem: "GA4 had created a Google tag on its own, and it was being mixed up with the real Google Tag Manager container. It also wasn’t settled how the marketing pixel should be installed.",
  did: [
    "Separated the tag GA4 had created automatically from the real Google Tag Manager container.",
    "Compared a direct pixel install with a managed install, and chose between them.",
  ],
  result: null as string | null,
  stack: ["GA4", "Google Tag Manager", "Pixel setup"],
};
