import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Title from "@/components/ui/Title";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "nLeague Overlay v2",
  description: "Riichi Mahjong Overlay for nLeague Season",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
          <body className={inter.className}>
            <Title />
            {children}
          </body>
    </html>
  );
}
