import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import { invitationData } from "@/data/invitation";
import { formatEventDate, formatEventTime } from "@/lib/datetime";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const names = invitationData.family.familyName;

const { event, venue } = invitationData;

const title = `Undangan Metatah · ${names}`;
// Reads as a personal invitation in the WhatsApp/Telegram card (~2 lines).
const description = `Kami mengundang Anda pada ${event.ceremony}: ${formatEventDate(event)}, pukul ${formatEventTime(event.startTime)} ${event.timezoneLabel}, ${venue.name}. Mohon doa restu.`;

// Absolute base for og:image. A missing SITE_URL must never leave localhost in
// the preview, so fall back to the host the platform serves the site from.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ??
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Undangan Metatah",
  // "/" so personal links (?to=Nama) share one canonical URL and one preview.
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Undangan Metatah", locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  // A private family invitation: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${cormorant.variable} ${lato.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
