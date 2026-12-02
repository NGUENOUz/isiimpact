import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/CartContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ISI Impact – Leadership, Stratégie & Développement Personnel",
  description:
    "ISI Impact accompagne les particuliers, jeunes, entrepreneurs et organisations. Coaching individuel, formation en groupe et e-books de référence.",
  keywords: [
    "leadership",
    "développement personnel",
    "coaching individuel",
    "formation professionnelle",
    "ISI Impact",
    "Jean Noël Gehy",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "ISI Impact – Leadership, Stratégie & Développement Personnel",
    description:
      "Accompagnement sur-mesure pour surmonter le doute, débloquer les croyances limitantes et concrétiser vos projets.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
