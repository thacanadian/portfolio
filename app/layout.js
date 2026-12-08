import "./globals.css";
import "lenis/dist/lenis.css";
import "./motion.css";
import "./launch.css";
import SmoothMotion from "./SmoothMotion";
import Analytics from "./Analytics";

const siteUrl = "https://noahkrynicki-portfolio.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Noah Krynicki | Implementation, Product Operations & Customer Success",
    template: "%s — Noah Krynicki",
  },
  description:
    "Noah Krynicki is a Fort Worth-based manager and software builder pursuing implementation, product operations, and technical customer success roles.",
  authors: [{ name: "Noah Krynicki" }],
  creator: "Noah Krynicki",
  keywords: [
    "Noah Krynicki",
    "implementation",
    "product operations",
    "technical customer success",
    "software portfolio",
    "Fort Worth",
    "DFW",
    "operations",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Noah Krynicki | Implementation, Product Operations & Customer Success",
    description: "A Fort Worth manager and software builder pursuing implementation, product operations, and technical customer success roles.",
    type: "website",
    url: siteUrl,
    siteName: "Noah Krynicki",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noah Krynicki | Implementation, Product Operations & Customer Success",
    description: "A Fort Worth manager and software builder pursuing implementation, product operations, and technical customer success roles.",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Noah Krynicki",
  url: siteUrl,
  image: `${siteUrl}/noah-krynicki.webp`,
  jobTitle: "Manager pursuing implementation, product operations, and technical customer success",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    addressCountry: "US",
  },
  sameAs: [
    "https://github.com/thacanadian",
    "https://www.linkedin.com/in/noah-krynicki-48513b312/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Noah Krynicki Portfolio",
  url: siteUrl,
  author: { "@type": "Person", name: "Noah Krynicki" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <SmoothMotion />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
