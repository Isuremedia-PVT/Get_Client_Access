import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { Header, Footer } from "@/components/site-chrome";
import { CONTACT, IS_STAGING, SITE_URL } from "@/data/site";
import "./globals.css";

// next/font downloads these at build time and serves them from the site itself, so visitors never hit Google Fonts.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-bricolage", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

const description = "Rex Brown helps heads of B2B sales and sales training managers find what's stalling their team, then trains and coaches them on real deals.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Get Client Access | Sales Management Coaching with Rex Brown",
    template: "%s | Get Client Access",
  },
  description,
  robots: IS_STAGING ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    siteName: "Get Client Access",
    title: "Get Client Access | Sales Management Coaching with Rex Brown",
    description: "Sales assessments, custom training and in-field coaching for B2B sales teams.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Get Client Access: Your sales team doesn't need another course. It needs a partner in the field." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Get Client Access | Rex Brown",
    description: "Sales assessments, custom training and in-field coaching for B2B sales teams.",
    images: ["/og.png"],
  },
};

// Structured data so search engines know who the business is and how to reach it.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Get Client Access",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo@2x.png`,
  image: `${SITE_URL}/og.png`,
  description,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  founder: { "@type": "Person", name: "Rex Brown" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${sourceSans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="min-h-[100dvh] flex flex-col">
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
