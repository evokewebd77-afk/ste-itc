import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { DEFAULT_DESCRIPTION, pageMetadata, SITE_URL } from "@/lib/seo";
import { siteInfo } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: "",
    description: DEFAULT_DESCRIPTION,
    path: "/",
    image: "/Logo_y5mqli-removebg-preview.png",
    imageAlt: "Standard Test Equipment logo",
  }),
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "ZBbRm1TcgnVj89NcxKudQKX7zTXplQLDokQhXWnznRs",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteInfo.name,
            url: SITE_URL,
            logo: `${SITE_URL}/logo.webp`,
            email: siteInfo.email,
            telephone: siteInfo.phone,
            areaServed: "IN",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Plot No. 146, Ground Floor, Sector 82, JLPL Industrial Area, Sahibzada Ajit Singh Nagar",
              addressLocality: "Mohali",
              addressRegion: "Punjab",
              postalCode: "160062",
              addressCountry: "IN",
            },
          }}
        />
        <Analytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TK7HT4T3"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {
            "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());"
          }
        </Script>
      </body>
    </html>
  );
}
