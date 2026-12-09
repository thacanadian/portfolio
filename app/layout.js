import "./globals.css";




import Analytics from "./Analytics";

const siteUrl = "https://noahkrynicki-portfolio.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Noah Krynicki | Software, AI & Fintech",
    template: "%s — Noah Krynicki",
  },
  description:
    "Noah Krynicki’s portfolio: software projects, AI integrations, and business operations experience. Pursuing technology and finance roles, with an interest in fintech.",
  authors: [{ name: "Noah Krynicki" }],
  creator: "Noah Krynicki",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Noah Krynicki | Software, AI & Fintech",
    description: "Software, AI integrations, and operations projects from Noah Krynicki. Exploring careers in technology, finance, and fintech.",
    type: "website",
    url: siteUrl,
    siteName: "Noah Krynicki",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noah Krynicki | Software, AI & Fintech",
    description: "Software, AI integrations, and operations projects from Noah Krynicki. Exploring careers in technology, finance, and fintech.",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Noah Krynicki",
  url: siteUrl,
  image: `${siteUrl}/noah-krynicki.webp`,
  jobTitle: "Manager",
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

        <Analytics />
        {children}
      </body>
    </html>
  );
}
