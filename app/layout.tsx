import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "BadgeBazaar - Digital Badge Marketplace",
  description: "The premier marketplace for buying, selling, and trading digital badges on Abstract L2",
  keywords: ["badges", "NFT", "marketplace", "Abstract", "blockchain"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
