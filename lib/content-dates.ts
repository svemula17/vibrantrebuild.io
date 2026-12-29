import dates from "@/content/lastmod.json";

/* The day each page's content last changed, as "YYYY-MM-DD". The file is
   written from git history by scripts/content-dates.mjs before every build;
   nothing here reads the clock. */
const urls: Record<string, string> = dates.urls;

/** "YYYY-MM-DD" for a site path such as "/services/managed-it/", or undefined. */
export function lastModified(path: string): string | undefined {
  return urls[path];
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

/** "2026-09-09" -> "September 9, 2026"; "2026-09" -> "September 2026".
    Formatted by hand so the result never depends on the build machine's
    locale or timezone. */
export function formatDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = MONTHS[m - 1];
  if (!month) return iso;
  return d ? `${month} ${d}, ${y}` : `${month} ${y}`;
}
