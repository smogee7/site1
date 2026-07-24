import { Unbounded, Oswald, Inter, Caveat } from "next/font/google";
import "./globals.css";
import SvgFilters from "@/components/SvgFilters";

const display = Unbounded({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-display",
});

const cond = Oswald({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-cond",
});

const body = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-body",
});

const hand = Caveat({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-hand",
});

export const metadata = {
  title: "4 УГЛА — Здесь рождаются строки. Здесь остаются свои.",
  description:
    "Андеграундное пространство в центре Санкт-Петербурга: уличное искусство, граффити, streetwear BLATOSPHERA, музыка и чайная комната. Невский проспект, 1.",
  keywords: [
    "4 УГЛА",
    "Санкт-Петербург",
    "граффити",
    "стрит-арт",
    "streetwear",
    "BLATOSPHERA",
    "хип-хоп",
    "чайная церемония",
  ],
  openGraph: {
    title: "4 УГЛА",
    description: "Здесь рождаются строки. Здесь остаются свои.",
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${cond.variable} ${body.variable} ${hand.variable}`}
    >
      <body className="font-body bg-ink text-bone antialiased">
        <SvgFilters />
        {children}
      </body>
    </html>
  );
}
