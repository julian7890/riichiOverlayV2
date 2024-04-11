import { Libre_Franklin, DM_Sans } from "next/font/google";
import localFont from 'next/font/local';

import "./overlay.css";

const libre = Libre_Franklin({ subsets: ["latin"], weight: '600', });
const dmSans = DM_Sans({subsets: ["latin"]})
const avant = localFont({src: '../../public/resources/fonts/ITCAvantGardePro-Demi.otf'})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <section className={avant.className}>{children}</section>;
}
