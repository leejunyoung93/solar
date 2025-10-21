import type { Metadata } from "next";
import { Oswald, Days_One, Montserrat } from "next/font/google";
import "./globals.css";
import "./animations.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CursorEffect from "@/components/CursorEffect";
import GlobalLoading from "@/components/GlobalLoading";

const oswald = Oswald({ subsets: ["latin"] });
const daysOne = Days_One({ subsets: ["latin"], weight: "400" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["200", "300", "400", "500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "SOLARBET",
  description: "Next 15 + Tailwind 3.4 starter with fs fallback",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`min-h-dvh bg-brand-dark text-white antialiased ${montserrat.className}`} style={{ '--font-days-one': daysOne.style.fontFamily, '--font-montserrat': montserrat.style.fontFamily } as React.CSSProperties}>
        <GlobalLoading />
        <CursorEffect />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
