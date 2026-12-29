import { GoogleAnalytics } from "@next/third-parties/google";
import { privacyPolicyCoversAnalytics } from "@/content/legal";

/* Google Analytics 4. Off unless NEXT_PUBLIC_GA_ID is set when the site is
   built (a static export reads it at build time, not at request time), so a
   build without the variable ships no analytics code at all.

   Consent Mode v2: the three advertising signals default to "denied", which
   is what the site needs today, because it runs no ads and sends nothing to
   Google Ads. The default is pushed by a plain inline script, placed first,
   so it is already in the dataLayer when gtag's "config" call arrives.

   TODO(vibrant): legal review. analytics_storage is left at Google's default
   (granted), so GA4 sets its first-party cookies for every visitor. If
   visitors from the EEA or the UK matter, that needs a consent banner and
   analytics_storage: "denied" until they agree.

   The privacy policy has to change first. It currently says the site sets
   no tracking cookies and promises an update before analytics is added
   (content/legal.ts). So setting NEXT_PUBLIC_GA_ID is not enough: the build
   stops until privacyPolicyCoversAnalytics is true in that file. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/* The id goes into an inline script, so it is checked rather than trusted. */
const VALID = /^G-[A-Z0-9]{4,20}$/;

const CONSENT_DEFAULTS =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
  "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});";

export function Analytics() {
  if (!GA_ID) return null;
  if (!VALID.test(GA_ID)) {
    console.warn(`analytics: NEXT_PUBLIC_GA_ID "${GA_ID}" is not a GA4 measurement id (G-XXXXXXXXXX); analytics left off.`);
    return null;
  }
  if (!privacyPolicyCoversAnalytics) {
    throw new Error(
      'analytics: NEXT_PUBLIC_GA_ID is set, but the privacy policy still says this site sets no tracking cookies and has no analytics. ' +
        'Rewrite the "Cookies and analytics" section in content/legal.ts and its "last updated" month, then set privacyPolicyCoversAnalytics to true there. ' +
        "To build without analytics, unset NEXT_PUBLIC_GA_ID."
    );
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS }} />
      <GoogleAnalytics gaId={GA_ID} />
    </>
  );
}
