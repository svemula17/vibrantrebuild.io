import { sendGAEvent } from "@next/third-parties/google";

/* GA4 events, sent only when analytics was built in (NEXT_PUBLIC_GA_ID set).
   Nothing a visitor typed is sent: no name, email, phone or message. */

/** A contact form was accepted by the form service. GA4's recommended event
    for a lead, so it can be marked as a key event without custom setup. */
export function trackLead(interest: string) {
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  sendGAEvent("event", "generate_lead", {
    form_id: "callback",
    ...(interest ? { interest } : {})
  });
}
