import React from "react";
import Script from "next/script";

/**
 * Integração condicional com Google Analytics 4 (GA4).
 * Não carrega nenhum script nem adiciona impacto em performance enquanto
 * NEXT_PUBLIC_ENABLE_ANALYTICS !== "true" ou sem ID válido (G-XXXXXXXXXX).
 */
export function GoogleAnalytics() {
  const enabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  if (!enabled || !measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="alves-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
