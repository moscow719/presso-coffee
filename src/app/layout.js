import { Cairo, Amiri, Playfair_Display } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderContext";
import AppBottomNav from "@/components/AppBottomNav";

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

export const metadata = {
  title: "Presso — Coffee Ordering",
  description: "Good Coffee, Good Mood. Order handcrafted espresso and specialty drinks.",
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
          <main>{children}</main>
          <AppBottomNav />
        </OrderProvider>
      </body>
    </html>
  );
}