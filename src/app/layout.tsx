import type { Metadata } from "next";
import { Nanum_Myeongjo, Outfit } from "next/font/google";
import "./globals.css";

const myeongjo = Nanum_Myeongjo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-myeongjo",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "A Precious Invitation | Our Wedding Day",
  description: "Join us in celebrating our special day. A high-end luxury mobile invitation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${myeongjo.variable} ${outfit.variable}`}>
      <body className="bg-charcoal text-foreground antialiased bg-grain min-h-screen">
        {children}
      </body>
    </html>
  );
}
