"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

const push = (entry: Record<string, unknown>) => {
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push(entry);
};

// The dataLayer event for a clicked link, if it is one we track.
function eventFor(link: HTMLAnchorElement): string | null {
  if (link.protocol === "mailto:") return "email_click";
  if (site.bookingUrl && link.href === new URL(site.bookingUrl).href) return "booking_click";
  if (link.origin !== location.origin) return null;
  if (link.pathname === site.cvPath) return "cv_download";
  if (link.pathname === site.agencyPdfPath) return "agency_pdf_download";
  return null;
}

// Google Tag Manager plus click events. Loads after the page, so it doesn't compete with the hero.
export function TagManager({ id }: { id: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      const event = link && eventFor(link);
      if (event) push({ event, page_path: location.pathname });
    };
    document.addEventListener("click", onClick, true);

    const load = () => {
      if (document.getElementById("gtm")) return;
      push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.id = "gtm";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
      document.head.append(script);
    };
    if (document.readyState === "complete") load();
    else addEventListener("load", load, { once: true });
    return () => {
      document.removeEventListener("click", onClick, true);
      removeEventListener("load", load);
    };
  }, [id]);
  return null;
}
