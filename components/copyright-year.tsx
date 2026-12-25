"use client";

import { useEffect, useState } from "react";

/* The site is exported to static HTML, so a year written on the server is
   the year of the build and stays that way until the next deploy. This
   starts from that built year, so the first render in the browser matches
   the HTML, and then moves to the visitor's own year once the page is live.
   It only ever moves forward: a visitor's clock set in the past must not
   date the site earlier than it was built. With script off the built year
   stays. */
export function CopyrightYear({ built }: { built: number }) {
  const [year, setYear] = useState(built);

  useEffect(() => {
    const now = new Date().getFullYear();
    if (now > built) setYear(now);
  }, [built]);

  return <>{year}</>;
}
