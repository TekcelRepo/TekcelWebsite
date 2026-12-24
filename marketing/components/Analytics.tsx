"use client";

import { useEffect } from "react";
import { GTM_ID, SITE_URL } from "../site";

/**
 * Google Tag Manager (it contains Google Analytics 4 and Microsoft Clarity).
 * Runs on the real domain only, so that test versions do not distort the statistics,
 * and starts after the page has loaded, so that it does not slow the page down.
 */
export function Analytics() {
  useEffect(() => {
    if (location.hostname.replace(/^www\./, "") !== new URL(SITE_URL).hostname) return;
    const start = () => {
      if (document.getElementById("gtm")) return;
      const w = window as typeof window & { dataLayer?: unknown[] };
      (w.dataLayer ??= []).push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.id = "gtm";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.append(script);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return null;
}
