import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Twinkle Dental Care | Premium Dental Clinic in Lucknow",
  description: "Experience world-class dental care at Twinkle Dental Care, Lucknow. Specializing in dental implants, teeth whitening, invisible aligners, veneers, root canal, and smile design.",
  keywords: "dental clinic lucknow, teeth whitening lucknow, dental implants lucknow, root canal lucknow, best dentist lucknow",
  metadataBase: new URL("https://twinkledentalcare.in"),
  openGraph: {
    title: "Twinkle Dental Care | Premium Dental Clinic in Lucknow",
    description: "Award-winning dental care with cutting-edge technology.",
    url: "https://twinkledentalcare.in",
    siteName: "Twinkle Dental Care",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Twinkle Dental Care",
  url: "https://twinkledentalcare.in",
  telephone: "+91-9876543210",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12, Hazratganj, MG Road",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226001",
    addressCountry: "IN",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "847" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
