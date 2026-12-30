import type { Metadata } from "next";
import "./globals.css";

const siteTitle = "Holzhauser Facility Services | Commercial Cleaning";
const siteDescription = "Professional commercial cleaning for offices, workplaces, and facilities across Long Island. Request a tailored cleaning estimate from Holzhauser Facility Services.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Holzhauser Facility Services",
  serviceType: [
    "Office and workplace cleaning",
    "Commercial janitorial services",
    "Facility deep cleaning",
  ],
  description: siteDescription,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Long Island, New York",
  },
  provider: {
    "@type": "LocalBusiness",
    name: "Holzhauser Facility Services",
  },
};

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Holzhauser Facility Services",
  },
  description: siteDescription,
  keywords: [
    "commercial cleaning Long Island",
    "office cleaning Long Island",
    "janitorial services Long Island",
    "facility cleaning Long Island",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
