// Copy for /agencies. Text holding a "[JOFFREY: ...]" question stays off the page until it is answered.

const isAnswered = (text: string) => !text.includes("[JOFFREY:");

export const agencies = {
  title: "White-label Shopify developer for agencies",
  description:
    "A senior Shopify Plus developer your agency can hand tickets to, under your brand. Theme builds, fixes, migrations, speed and tracking for agencies in the UK, Australia, New Zealand and the US.",
  lead: "Theme builds, fixes, migrations, speed and tracking work, done inside your tickets and tools. Your client only ever sees your agency.",
  scope: [
    { title: "Theme builds and sections", body: "Shopify and Shopify Plus themes, custom sections and templates." },
    { title: "Fixes and app conflicts", body: "Bugs and production issues traced to the root cause." },
    { title: "Migrations", body: "Theme and platform moves, such as Framer to Shopify." },
    { title: "Speed sprints", body: "Page speed and Core Web Vitals, in small tested releases." },
    { title: "Tracking setups", body: "GA4, Google Tag Manager and Meta Pixel." },
    { title: "Landing pages", body: "Campaign pages and HTML email templates." },
    { title: "Ongoing support", body: "As tickets or a monthly retainer." },
  ],
  steps: [
    { title: "You send a ticket", body: "By Jira, Slack or email. I work in your tools." },
    { title: "I confirm scope", body: "You get a price or an hours estimate before I start." },
    { title: "I build and test", body: "On a preview theme or dev store, with QA on mobile and desktop." },
    { title: "You review and ship", body: "Or I ship on your go-ahead." },
  ],
  promises: [
    "I never contact your client unless you ask.",
    "I’m happy to sign your NDA.",
    "Your client’s work doesn’t appear in my portfolio without your written OK.",
    "You keep all code and access, and I hand everything over at the end.",
  ],
  zones: [
    { place: "Australia & New Zealand", body: "A few hours apart. Tickets sent by mid-afternoon are usually ready the next morning." },
    { place: "UK & Europe", body: "Your mornings land in my afternoon, so small tickets can often be done the same day." },
    { place: "United States", body: "Tickets sent at the end of your day are usually done by your morning." },
  ],
  zonesNote: "I’m in Cebu, Philippines (GMT+8). Async-first, with one short weekly call if needed.",
  ai: {
    title: "AI-accelerated, human-reviewed.",
    body: "I use AI coding tools such as Claude Code to draft code and changes, then I review and test every change on a preview theme or staging site before it ships.",
  },
  // Each answer is a list of sentences, so one open question doesn't hide the rest.
  faq: [
    {
      q: "How do rates and payment work?",
      a: ["Tickets and packages have a fixed price or an hours estimate, agreed before I start.", "I send an invoice.", "[JOFFREY: confirm payment methods, currency and payment terms]"],
    },
    {
      q: "What access do you need?",
      a: [
        "Only what the ticket needs, and you can remove it at any time.",
        "[JOFFREY: confirm] For Shopify, I send a collaborator request from my Shopify Partner account.",
      ],
    },
    {
      q: "Will you sign a contract or NDA?",
      a: ["Yes, I’m happy to sign your NDA.", "[JOFFREY: confirm whether you sign agency contracts, or offer your own]"],
    },
    {
      q: "How fast is turnaround?",
      a: ["Small tickets usually take 1–2 business days on a retainer.", "For anything bigger, I confirm timing with the scope."],
    },
    {
      q: "What happens if something breaks?",
      a: [
        "I test on a preview theme or staging site first and track changes in Git, so a release can be rolled back.",
        "If a problem still gets through, send it to me and I trace the root cause.",
        "[JOFFREY: confirm how long you fix problems from your own work at no charge]",
      ],
    },
  ]
    .map((f) => ({ q: f.q, a: f.a.filter(isAnswered) }))
    .filter((f) => f.a.length > 0),
};
