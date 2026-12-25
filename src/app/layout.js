import { Amiri, Cairo, Playfair_Display } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileNav from "@/components/MobileNav";

// خط عربي serif للعناوين
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

// خط Latin serif للعناوين (اسم البراند والعناوين الإنجليزية)
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

// خط عربي sans للنصوص الأساسية
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Presso | Premium Coffee",
    template: "%s | Presso",
  },
  description: "Presso — Premium coffee",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fcfaf7",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${playfair.variable} ${cairo.variable}`}
    >
      <body>
        <div className="app-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
          <MobileNav />
        </div>
      </body>
    </html>
  );
}