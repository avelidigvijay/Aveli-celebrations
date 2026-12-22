import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AVELI'S Invitation | Housewarming, Ceremonies & Birthday Celebrations",
  description:
    "Join Smt. & Sri Mangalagowri-Damodar Rao Aveli on Saturday, 2nd January 2027 at Padma Nilayam, Devunoor Village, Dharmasagar Mandal, Warangal District for our Housewarming, Sudarshana Homam, Naming & Ear Piercing Ceremony, Sri Laxminarayana Kalyanam, and Birthday & Cultural Celebrations.",
  keywords: [
    "Aveli Invitation",
    "Padma Nilayam",
    "Housewarming Invitation",
    "Warangal",
    "Devunoor Village",
    "Dharmasagar",
    "Naming Ceremony",
    "South Indian Digital Invitation",
  ],
  openGraph: {
    title: "AVELI'S Invitation — 2nd January 2027",
    description:
      "|| Om Shri Ganeshaya Namah || Cordially inviting you to our family celebrations at Padma Nilayam, Warangal District.",
    url: "/",
    siteName: "AVELI'S Invitation",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "AVELI'S Invitation — Padma Nilayam, Saturday 2nd January 2027",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AVELI'S Invitation — 2nd January 2027",
    description:
      "|| Om Shri Ganeshaya Namah || Cordially inviting you to our family celebrations at Padma Nilayam, Warangal District.",
    images: ["/images/og-preview.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FCF9F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-ivory text-ink font-sans antialiased overflow-x-hidden selection:bg-gold-light/40 selection:text-maroon-deep">
        {children}
      </body>
    </html>
  );
}
