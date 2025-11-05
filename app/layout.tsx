import type { Metadata } from "next";
import { Prompt, Playfair_Display } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["thai", "latin"],
  variable: "--font-prompt",
  display: 'swap',
});

const playfair = Playfair_Display({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: "Digital Menu Book - ร้านอาหารบ้านสวน",
  description: "เมนูอาหารดิจิทัล สไตล์หนังสือพลิกหน้า",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="h-full w-full">
      <body
        className={`${prompt.variable} ${playfair.variable} antialiased h-full w-full m-0 p-0`}
        style={{ fontFamily: 'var(--font-prompt)' }}
      >
        {children}
      </body>
    </html>
  );
}
