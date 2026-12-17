import type { Metadata, Viewport } from "next";
import { Rubik, Assistant } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-rubik",
});

const assistant = Assistant({
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-assistant",
});

const title = "ספירלה - התפתחות וייעוץ שינה לתינוקות | ספיר ג׳רבי";
const description =
  "ליווי מקצועי ורגיש לאימהות ותינוקות בגילאי 0-2. סדנאות התפתחות בקבוצה קטנה בלב השרון, פגישות פרטניות וייעוץ שינה בגישה הוליסטית עם ספיר ג׳רבי.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sapirgerbi.com"),
  title,
  description,
  keywords: [
    "ספירלה",
    "ספיר ג׳רבי",
    "התפתחות תינוקות",
    "ייעוץ שינה",
    "סדנאות התפתחות",
    "ליווי התפתחותי",
    "תינוקות 0-2",
    "השרון",
  ],
  authors: [{ name: "ספיר ג׳רבי" }],
  creator: "ספיר ג׳רבי",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: "/",
    siteName: "ספירלה",
    title,
    description,
    images: [
      {
        url: "/sapir-2.jpg",
        width: 2525,
        height: 3787,
        alt: "ספיר ג׳רבי משחקת עם תינוק - ספירלה",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/sapir-2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#fffaf3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${rubik.variable} ${assistant.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
