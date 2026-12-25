import Script from "next/script";

/** The Google Analytics property "RooftopIQ". The number is public by design: every visitor's browser gets it. */
const GOOGLE_ANALYTICS_ID = "G-QRYR7QN9WD";

/** Google Analytics on the public pages: page views by itself, and a sent trial form as "generate_lead" (LeadForm). */
export function GoogleTag() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function gtag() { window.dataLayer.push(arguments); };
window.gtag("js", new Date());
window.gtag("config", "${GOOGLE_ANALYTICS_ID}");`}
      </Script>
    </>
  );
}
