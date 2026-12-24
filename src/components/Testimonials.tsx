import data from "@/content/testimonials.json";

// Real client quotes only. An entry: { "quote": "...", "name": "...", "role": "...", "company": "..." }.
interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
}

const testimonials: Testimonial[] = data;

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-title" className="mt-20 border-t border-line pt-14 md:mt-24 md:pt-16 print:hidden">
      <h3 id="testimonials-title" className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
        What clients say
      </h3>
      <ul className="mt-10 grid gap-8 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name + t.quote}>
            <figure className="border-l border-accent pl-5">
              <blockquote className="font-serif text-[1.35rem] leading-snug text-ink">{t.quote}</blockquote>
              <figcaption className="mt-3 text-[13.5px] text-ink-muted">{[t.name, t.role, t.company].filter(Boolean).join(", ")}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
