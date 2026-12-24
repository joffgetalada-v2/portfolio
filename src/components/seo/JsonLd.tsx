import { profile, upworkUrl } from "@/content/profile";
import { offers } from "@/content/offers";
import { site } from "@/content/site";

// schema.org Person and the service they run. "<" is escaped so the JSON can't close the script tag.
export function JsonLd() {
  const sameAs = [profile.links.linkedin, profile.links.github, upworkUrl].filter(Boolean);

  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: profile.name,
    alternateName: "Joffrey Getalada",
    jobTitle: profile.role,
    description: profile.summary,
    email: profile.email,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cebu",
      addressCountry: "PH",
    },
    sameAs,
    knowsAbout: Array.from(new Set(profile.skills.flatMap((g) => g.items))),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Cebu",
    },
    knowsLanguage: profile.languages.map((l) => l.split(" (")[0]),
  };

  const service = {
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: `${profile.name}, Shopify development`,
    description: "White-label Shopify and Shopify Plus development for agencies, and direct work for brands.",
    url: `${site.url}/agencies`,
    image: `${site.url}/opengraph-image`,
    email: profile.email,
    founder: { "@id": person["@id"] },
    address: person.address,
    areaServed: [...profile.markets],
    makesOffer: offers.map((o) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: o.name, description: o.short },
    })),
  };

  const graph = { "@context": "https://schema.org", "@graph": [person, service] };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
