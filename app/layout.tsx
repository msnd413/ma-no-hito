import type { Metadata } from "next";
import { Noto_Sans_JP, Playfair_Display } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M&Aの人 | M&A・事業承継のリアルを発信",
  description: "M&A仲介の現場から、売却・承継を考えるオーナー経営者に役立つ情報を発信。速報・Tips・事業承継ノウハウを毎日更新。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${playfair.variable} font-sans antialiased bg-[#0a0a0a] text-[#f5f0e8]`}>
        {children}
      </body>
    </html>
  );
}
