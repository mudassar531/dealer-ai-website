import Script from "next/script";

/** The Google tag of the Analytics property "RooftopIQ" (G-QRYR7QN9WD), as Google gives it: a Tag Manager container. Public by design. */
const GOOGLE_TAG_CONTAINER = "GTM-TMM4PVRS";
/** RooftopIQ's Google Ads account, so that a trial request can be counted as the result of an ad. */
const GOOGLE_ADS_TAG = "AW-18648220219";

/** Google's tag on the public pages: page views by itself, and a sent trial form as "generate_lead" (LeadForm). */
export function GoogleTag() {
  return (
    <>
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function gtag() { window.dataLayer.push(arguments); };
window.gtag("js", new Date());
window.gtag("config", "${GOOGLE_ADS_TAG}");`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_CONTAINER}`} strategy="afterInteractive" />
    </>
  );
}
