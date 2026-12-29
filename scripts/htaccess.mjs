/**
 * Writes out/.htaccess so the Apache config ships with the build instead of
 * living only on the server, unversioned.
 *
 * The host (Apache 2.4) honours this file and has mod_headers on: checked
 * against the live site on 2026-12-28, where HTML comes back with
 * "max-age=0, must-revalidate" and hashed assets with "immutable", exactly
 * as set below. (An older note here said the opposite; it was out of date.)
 * Everything that sets a header is still wrapped in <IfModule>, so a host
 * without the module ignores the block instead of failing with a 500.
 *
 * To test a change before it goes anywhere near the live site, serve out/
 * with the Apache that ships with macOS (/usr/sbin/httpd, AllowOverride All)
 * and read the response headers with curl.
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";

/* Content-Security-Policy, sent as Report-Only for now: the browser reports
   what the policy WOULD block (in its console) and blocks nothing, so a gap
   in this list cannot break the site.

   What each source is for:
     script-src   'unsafe-inline' is required: Next inlines its hydration
                  data and this site inlines two small boot scripts, and a
                  static export cannot attach a per-request nonce.
                  googletagmanager.com is Google Analytics (only loaded when
                  NEXT_PUBLIC_GA_ID is set).
     style-src    'unsafe-inline' for the style attributes React writes.
     img-src      data: for inline SVG placeholders; the Google hosts are
                  Analytics' measurement pixels.
     connect-src  the three form services the contact form can post to, and
                  Analytics.
     frame-src    the Google Maps embed on the contact page.

   TODO(vibrant): to enforce it, (1) add a reporting endpoint (report-to /
   report-uri), (2) run Report-Only for a few weeks and read the reports,
   (3) rename the header to Content-Security-Policy. Until step 3 this
   header protects nothing; it only measures. */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://formsubmit.co https://formspree.io https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'"
].join("; ");

/* Strict-Transport-Security, in two stages.

   Once a browser has seen this header it refuses plain http for max-age
   seconds, and stops offering a "proceed anyway" button when the
   certificate is wrong. Taking the header away later does not undo that;
   only time does. So it starts short:

     trial   one day, this host only. If the certificate lapses, visitors
             are locked out for a day at most, and no subdomain is affected.
     full    two years, every subdomain: the value the SEO brief asked for,
             and the one browsers' preload lists require.

   TODO(vibrant): switch HSTS_STAGE to "full" once both of these are true:
   (1) certificate renewal for vibrantinc.com is automatic. It was not on
   2026-12-24, when the certificate expired and the site showed a warning
   until it was renewed by hand in the hosting account; under "full" that
   lapse would have locked out every returning visitor until it was fixed.
   (2) every subdomain people use (mail, webmail, any portal) serves valid
   HTTPS, because includeSubDomains applies the rule to all of them.
   TODO(vibrant): "preload" is left off on purpose. Add it, and submit the
   domain at hstspreload.org, only after "full" has run without trouble for
   some months; preloading is slow to undo. */
const HSTS = {
  trial: "max-age=86400",
  full: "max-age=63072000; includeSubDomains"
};
const HSTS_STAGE = "trial";

const BODY = `Options -Indexes
DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # Preserve the canonical form the old WordPress site used: https, no www.
  RewriteCond %{HTTPS} !=on
  RewriteRule ^(.*)$ https://vibrantinc.com/$1 [R=301,L]

  RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
  RewriteRule ^(.*)$ https://vibrantinc.com/$1 [R=301,L]
</IfModule>

# Old WordPress is parked in /wp-old/. Block it outright: those files are PHP,
# and that install had a backdoor disclosure.
RedirectMatch 404 ^/wp-old/.*$

ErrorDocument 404 /404.html

# File types this Apache may not know. With "nosniff" below, a browser will
# not guess, so each one has to be declared.
<IfModule mod_mime.c>
  AddType application/manifest+json .webmanifest
  AddType font/woff2 .woff2
  AddType image/webp .webp
  AddType image/avif .avif
  AddType text/plain .txt
  AddCharset utf-8 .txt .html .css .js .json .xml .webmanifest
</IfModule>

# Per-page social preview images are exported as files named
# "opengraph-image", with no extension, so Apache cannot tell what they are.
# They are PNGs.
<FilesMatch "^(opengraph|twitter)-image$">
  ForceType image/png
</FilesMatch>

<IfModule mod_headers.c>
  # ── Caching ──────────────────────────────────────────────────────────
  # Images, fonts and icons at fixed URLs (/icon.png, /og-image.png, the
  # per-page social images) can change in a deploy, so they are cached for
  # a day, not a year.
  <FilesMatch "\\.(png|jpg|jpeg|svg|webp|avif|ico|woff2|pdf|webmanifest)$">
    Header set Cache-Control "public, max-age=86400"
  </FilesMatch>
  <FilesMatch "^(opengraph|twitter)-image$">
    Header set Cache-Control "public, max-age=86400"
  </FilesMatch>
  # HTML, and the text files crawlers re-read, must revalidate or a deploy
  # stays invisible.
  <FilesMatch "\\.(html|txt|xml)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
  # Files with a content hash in their name never change at the same URL:
  # everything Next builds under /_next/static/, and a product diagram under
  # /media/diagrams/ whose name ends in eight hex digits (the start of its own
  # SHA-256) before .webp. Cache those for a year. A diagram saved without
  # the hash keeps the one-day rule above, so replacing it still shows.
  # <If> is applied after <FilesMatch>, so this wins for the files it matches.
  <If "%{REQUEST_URI} =~ m#^/(_next/static/|media/diagrams/[^/]+\\.[0-9a-f]{8}\\.webp$)#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>

  # ── Security headers ─────────────────────────────────────────────────
  # "always" also covers error pages and redirects.
  #
  # HSTS: see the note on stages in scripts/htaccess.mjs. This build sends
  # the "${HSTS_STAGE}" value.
  Header always set Strict-Transport-Security "${HSTS[HSTS_STAGE]}"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set X-Frame-Options "SAMEORIGIN"
  # Report-Only: measures, blocks nothing. See the note in scripts/htaccess.mjs.
  Header always set Content-Security-Policy-Report-Only "${CSP}"
</IfModule>

<IfModule mod_deflate.c>
  # Apache 2.4 maps .js to text/javascript, not application/javascript, so the
  # old list compressed no JavaScript at all. Both are listed deliberately.
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript \\
                                application/json application/xml text/xml image/svg+xml text/plain \\
                                application/manifest+json
</IfModule>
`;

const out = path.join(process.cwd(), "out", ".htaccess");
await writeFile(out, BODY, "utf8");
console.log("htaccess: wrote out/.htaccess");
