import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContactWidgets from "@/components/FloatingContactWidgets";
import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bharosadental.com"),

  title: {
    default: "Bharosa Dental Care — Your Smile, Our Priority",
    template: "%s | Bharosa Dental Care",
  },
  description:
    "Bharosa Dental Care is a trusted and well-equipped dental clinic in Mid Baneshwor, offering complete dental care for patients of all ages.",
  keywords: [
    "dental clinic Kathmandu",
    "dentist Nepal",
    "root canal",
    "dental implants",
    "teeth whitening",
    "braces",
    "Bharosa Dental Care",
    "painless dentistry",
    "cosmetic dentistry",
  ],
  authors: [{ name: "Bharosa Dental Care" }],
  openGraph: {
    title: "Bharosa Dental Care — Your Smile, Our Priority",
    description:
      "Bharosa Dental Care is a trusted and well-equipped dental clinic in Mid Baneshwor, offering complete dental care for patients of all ages.",
    url: "https://bharosadental.com",
    siteName: "Bharosa Dental Care",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Placeholder — replace with actual image
        width: 1200,
        height: 630,
        alt: "Bharosa Dental Care — Premium Dental Clinic in Kathmandu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharosa Dental Care — Your Smile, Our Priority",
    description:
      "Bharosa Dental Care is a trusted and well-equipped dental clinic in Mid Baneshwor. Book your appointment today.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD Structured Data for Local Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Bharosa Dental Care",
  description:
    "Bharosa Dental Care is a trusted and well-equipped dental clinic in Mid Baneshwor, offering complete dental care for patients of all ages.",
  url: "https://bharosadental.com",
  telephone: "+977-9849500786",
  email: "info@bharosadental.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bharosa Hospital, Devkota Sadak",
    addressLocality: "Kathmandu",
    addressRegion: "Bagmati",
    postalCode: "44600",
    addressCountry: "NP",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 27.7172,
    longitude: 85.324,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "15:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "500",
    bestRating: "5",
  },
  priceRange: "$$",
  image: "https://bharosadental.com/og-image.jpg",
};

const extensionHydrationGuardScript = `
(() => {
  const attributeNames = ["cz-shortcut-listen"];

  const cleanNode = (node) => {
    if (!(node instanceof HTMLElement)) return;

    for (const attributeName of attributeNames) {
      if (node.hasAttribute(attributeName)) {
        node.removeAttribute(attributeName);
      }
    }
  };

  const clean = () => {
    cleanNode(document.documentElement);
    cleanNode(document.body);
  };

  clean();

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes") {
        cleanNode(mutation.target);
      } else if (mutation.type === "childList") {
        clean();
      }
    }
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: attributeNames,
  });

  window.addEventListener("beforeunload", () => observer.disconnect(), { once: true });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <Script id="extension-hydration-guard" strategy="beforeInteractive">
          {extensionHydrationGuardScript}
        </Script>

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {/* Google Analytics Placeholder */}
        {/* Replace GA_MEASUREMENT_ID with your actual Google Analytics ID */}
        {/*
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
        */}

        {/* Google Tag Manager Placeholder */}
        {/* Replace GTM_ID with your actual GTM container ID */}
        {/*
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM_ID');
          `}
        </Script>
        */}

        {/* Tawk.to live chat */}
        <Script id="tawk-init" strategy="afterInteractive">
          {`
            window.Tawk_API = window.Tawk_API || {};
            window.Tawk_LoadStart = new Date();
          `}
        </Script>
        <Script
          id="tawk-widget"
          src="https://embed.tawk.to/69bcbc803917671c38e7f6bd/1jk4k0lvk"
          strategy="lazyOnload"
          charSet="UTF-8"
          crossOrigin="anonymous"
        />

        <Navbar />
        <main className="flex-1">{children}</main>
        <FloatingContactWidgets />
        <Footer />
         <div id="portal"></div>
      </body>
    </html>
  );
}
