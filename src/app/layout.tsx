import { Inter, Bodoni_Moda, Cormorant } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bodoni",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-cormorant",
  style: ["italic", "normal"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${bodoni.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
