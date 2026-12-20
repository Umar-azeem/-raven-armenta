import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import StatusBar from "@/components/StatusBar";
import { brand } from "@/lib/brand";
import { ScheduleProvider } from "@/components/ScheduleModal";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
const siteTitle = `${brand.name} | ${brand.title} | ${brand.brand} | ${brand.companyShort}`;
const siteDescription =
  `${brand.brand} helps buyers, homeowners, and investors find clear mortgage options with personal support from ${brand.name}, ${brand.title} at ${brand.company} (${brand.companyShort}) in California. NMLS ID# ${brand.nmls}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${brand.name} – ${brand.brand}`,
  },
  description: siteDescription,
  applicationName: brand.brand,
  authors: [{ name: brand.name }],
  keywords: [
    brand.name,
    brand.brand,
    brand.companyShort,
    "mortgage loan specialist",
    "California mortgage",
    "home loans",
    "refinance",
    "investor loans",
    "down payment assistance",
  ],
  openGraph: {
    type: "website",
    siteName: brand.brand,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: brand.assets.logo, alt: `${brand.brand} – ${brand.name}` }],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: [brand.assets.logo],
  },
  icons: {
    icon: [{ url: brand.assets.logo }],
    apple: [{ url: brand.assets.logo }],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0042AE",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-neutral-50">
      <body className="antialiased">
        <ScheduleProvider>
          <StatusBar />
          <Navbar />
          {children}
          {process.env.NODE_ENV === "production" && <Analytics />}
          <Footer />
        </ScheduleProvider>
      </body>
    </html>
  );
}
