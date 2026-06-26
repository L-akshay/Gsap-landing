import type { Metadata } from "next";
import { Anton, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Juice | ブラックベリージュース",
  description:
    "自然の恵みをそのまま閉じ込めた、ブラックベリーのプレミアムジュース。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${anton.variable} ${notoSansJp.variable}`}>
      <body>{children}</body>
    </html>
  );
}
