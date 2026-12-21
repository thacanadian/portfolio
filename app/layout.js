import "./globals.css";
import "./mobile.css";
import "./mobile-expressive.css";
import "./proof.css";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };




const siteUrl = "https://noahkrynicki-portfolio.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Noah Krynicki | Technical Implementation & Product Operations",
    template: "%s | Noah Krynicki",
  },
  description:
    "Noah Krynicki is a Fort Worth manager and software builder interested in software and AI development and fintech, with experience relevant to implementation, product operations, and technical customer success.",
  authors: [{ name: "Noah Krynicki" }],
  creator: "Noah Krynicki",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Noah Krynicki | Technical Implementation & Product Operations",
    description: "Software and AI projects, business operations experience, and an interest in fintech from Fort Worth-based builder Noah Krynicki.",
    type: "website",
    url: siteUrl,
    siteName: "Noah Krynicki",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noah Krynicki | Technical Implementation & Product Operations",
    description: "Software and AI projects, business operations experience, and an interest in fintech from Fort Worth-based builder Noah Krynicki.",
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

        {children}
      </body>
    </html>
  );
}
