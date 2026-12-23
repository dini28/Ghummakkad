import "./globals.css";
import "remixicon/fonts/remixicon.css";
import { Anek_Latin, Cormorant_Garamond } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-cormorant",
});

// latin-ext carries the rupee sign
const anek = Anek_Latin({
  subsets: ["latin", "latin-ext"],
  variable: "--font-anek",
});

export const metadata = {
  title: {
    default: "Ghummakkad: stays in Rajasthan with the full price first",
    template: "%s | Ghummakkad",
  },
  description:
    "Havelis, guest houses and desert camps across Rajasthan, with taxes and fees shown from the start.",
  openGraph: {
    title: "Ghummakkad",
    description: "Stays in Rajasthan, with the full price shown before you pay.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${anek.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="type-strong focus-ring sr-only z-50 rounded-control bg-white px-4 py-3 text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
