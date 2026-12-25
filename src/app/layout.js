import { Cairo, Amiri, Playfair_Display } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderContext";
import AppBottomNav from "@/components/AppBottomNav";
import PwaRegister from "@/components/PwaRegister";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://your-presso-domain.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Presso — Coffee Ordering",
    template: "%s | Presso",
  },
  description:
    "Good Coffee, Good Mood. Order handcrafted espresso and specialty drinks.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/home",
    siteName: "Presso",
    title: "Presso — Coffee Ordering",
    description:
      "Good Coffee, Good Mood. Order handcrafted espresso and specialty drinks.",
    images: [
      {
        url: "/icons/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Presso Coffee Ordering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Presso — Coffee Ordering",
    description:
      "Good Coffee, Good Mood. Order handcrafted espresso and specialty drinks.",
    images: ["/icons/icon-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Presso",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cairo.variable} ${amiri.variable} ${playfair.variable}`}
    >
      <body className="app-shell">
        <OrderProvider>
          <PwaRegister />
          <main>{children}</main>
          <AppBottomNav />
        </OrderProvider>
      </body>
    </html>
  );
}