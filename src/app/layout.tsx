import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppWidget } from "@/components/whatsapp-widget";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Jamuna Manpower Services & JMS Chemicals",
    template: "%s | JMS",
  },
  description:
    "Housekeeping, security, cleaning chemicals and medical uniforms for businesses across Telangana, with a primary focus on Medchal, Hyderabad and Secunderabad.",
  verification: {
    google: "Vx3LZc1FpZaMXvxzWcn9IFIKxt8Bt_fcXhnm42NW6aQ",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Jamuna Manpower Services & JMS Chemicals",
    description: site.tagline,
    url: site.domain,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jamuna Manpower Services & JMS Chemicals",
    description: site.tagline,
    images: ["/opengraph-image"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": site.domain + "/#localbusiness",
  name: site.name,
  url: site.domain,
  email: site.email,
  telephone: site.contacts.map((contact) => contact.phone),
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "H.No. 3-4, Gundla Pochampally",
    addressLocality: "Gundla Pochampally",
    addressRegion: "Telangana",
    postalCode: "500014",
    addressCountry: "IN",
  },
  areaServed: [
    "Telangana",
    "Medchal",
    "Hyderabad",
    "Secunderabad",
    "Kompally",
    "Jeedimetla",
    "Balanagar",
  ],
  knowsAbout: [
    "Manpower services in Medchal",
    "Security agency in Hyderabad and Secunderabad",
    "Housekeeping services Telangana",
    "Cleaning chemicals supplier Medchal",
    "Medical uniforms Hyderabad",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppWidget />
        <div className="sticky-contact-bar">
          <a href={`tel:${site.contacts[0].phoneLink}`}>
            <span>Call JMS</span>
            {site.contacts[0].phone}
          </a>
          <a
            href={`https://wa.me/${site.contacts[0].whatsapp}?text=${encodeURIComponent("Hello JMS, I would like to enquire about your services.")}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </div>
      </body>
    </html>
  );
}
