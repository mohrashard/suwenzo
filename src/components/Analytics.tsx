"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_ID } from "@/lib/analytics";

type Gtag = (...args: unknown[]) => void;

/**
 * Loads GA4 and records every click on a /go/whatsapp link, wherever it sits.
 * Renders nothing until NEXT_PUBLIC_GA_ID is set at build time.
 */
export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(
        'a[href^="/go/whatsapp"]'
      );
      if (!link) return;

      const params = new URL(link.href).searchParams;
      const { gtag } = window as unknown as { gtag?: Gtag };
      gtag?.("event", "whatsapp_click", {
        placement: params.get("src") ?? "unknown",
        intent: params.get("m") ?? "demo",
      });
    };

    // Capture phase, so a component that stops propagation cannot hide a lead.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
