import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { OrganizationSchema, WebSiteSchema } from "@/components/structured-data";
import { Providers } from "@/components/providers";
import { ScrollProgress } from "@/components/scroll-progress";
import { siteSettings } from "@/content/site-content";
import { MOTION_BOOT_SCRIPT } from "@/lib/motion";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  axes: ["opsz"] // optical sizing: Inter Display cut at heading sizes
});

/* Site-ownership tags for Google Search Console and Bing Webmaster Tools.
   Each is emitted only when its variable is set at build time, so an unset
   variable leaves no empty tag behind. */
const WEBMCP_TOKEN = process.env.WEBMCP_ORIGIN_TRIAL_TOKEN;
const GSC = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const BING = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteSettings.siteUrl),
  ...(GSC || BING
    ? {
        verification: {
          ...(GSC ? { google: GSC } : {}),
          ...(BING ? { other: { "msvalidate.01": BING } } : {})
        }
      }
    : {}),
  title: {
    default: siteSettings.defaultTitle,
    template: `%s | ${siteSettings.brandName}`
  },
  description: siteSettings.defaultDescription,
  openGraph: {
    title: siteSettings.defaultTitle,
    description: siteSettings.defaultDescription,
    url: siteSettings.siteUrl,
    siteName: siteSettings.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vibrant Inc: Optimizing your efficiency. Strengthening your bottom line."
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteSettings.defaultTitle,
    description: siteSettings.defaultDescription,
    images: ["/og-image.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    /* suppressHydrationWarning: the inline script below may add data-motion
       to this element before React hydrates it. */
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      {/* WebMCP is a Chrome origin trial: the browser only honours the form
          attributes on the contact form (toolname and friends) on a site
          that presents a trial token. Set WEBMCP_ORIGIN_TRIAL_TOKEN at build
          time to emit it; without the variable there is no tag at all. */}
      {WEBMCP_TOKEN && (
        <head>
          <meta httpEquiv="origin-trial" content={WEBMCP_TOKEN} />
        </head>
      )}
      <body className="min-h-screen flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
        <Analytics />
        <OrganizationSchema />
        <WebSiteSchema />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-neutral-900 focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Providers>
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
