"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, getConsent } from "@/lib/consent";
import { captureAttribution } from "@/lib/track";

interface Ids { gtm?: string; ga4?: string; metaPixel?: string; googleAds?: string }
const SAFE = /^[A-Za-z0-9_-]+$/;

/** Loads third-party tags ONLY after the visitor grants consent. */
export function Analytics({ ids }: { ids: Ids }) {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    captureAttribution();
    setGranted(getConsent() === "granted");
    const on = (e: Event) => setGranted((e as CustomEvent).detail === "granted");
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);

  if (!granted) return null;
  const gtm = ids.gtm && SAFE.test(ids.gtm) ? ids.gtm : undefined;
  const ga4 = ids.ga4 && SAFE.test(ids.ga4) ? ids.ga4 : undefined;
  const pixel = ids.metaPixel && SAFE.test(ids.metaPixel) ? ids.metaPixel : undefined;
  const ads = ids.googleAds && SAFE.test(ids.googleAds) ? ids.googleAds : undefined;

  return (
    <>
      {gtm && (
        <Script id="gtm" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
          (function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');
        `}</Script>
      )}
      {!gtm && (ga4 || ads) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4 ?? ads}`} strategy="afterInteractive" />
          <Script id="gtag" strategy="afterInteractive">{`
            window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
            gtag('js',new Date());${ga4 ? `gtag('config','${ga4}');` : ""}${ads ? `gtag('config','${ads}');` : ""}
          `}</Script>
        </>
      )}
      {pixel && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init','${pixel}');fbq('track','PageView');
        `}</Script>
      )}
    </>
  );
}
