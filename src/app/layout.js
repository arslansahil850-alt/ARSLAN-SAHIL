import { Manrope, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import seoConfig from "@/config/seo";
import { createMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  ...createMetadata(),

  metadataBase: new URL(seoConfig.baseUrl),

  title: {
    default: seoConfig.title,
    template: `%s | ${seoConfig.siteName}`,
  },
};

export const viewport = {
  themeColor: seoConfig.themeColor,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang={seoConfig.language}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <body>
        <div className="site-shell">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
