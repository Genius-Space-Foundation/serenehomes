import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RossyRealestate.com | Luxury Homes. Better Lives.",
  description:
    "Find your dream luxury property worldwide. Handpicked villas, penthouses, and private architectural estates.",
  metadataBase: new URL("https://rossyrealestate.com"),
  openGraph: {
    title: "RossyRealestate.com | Luxury Homes. Better Lives.",
    description:
      "Find your dream luxury property worldwide. Handpicked villas, penthouses, and private architectural estates.",
    siteName: "RossyRealestate.com",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "RossyRealestate.com",
    url: "https://rossyrealestate.com",
    logo: "https://rossyrealestate.com/images/logo.png",
    description: "Ultra-prime luxury real estate brokerage, architectural acquisitions, and asset management in Ghana.",
    telephone: "+233 30 274 7325",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Independence Avenue, East Legon",
      addressLocality: "Accra",
      addressCountry: "GH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 5.6358,
      longitude: -0.1558,
    },
    priceRange: "$$$$",
  };

  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-surface text-brand-text antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

