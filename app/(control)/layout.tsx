import { Inter } from "next/font/google";

import Title from "@/components/ui/Title";
import "./control.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className={inter.className}>
      <Title />
      {children}
    </section>
  );
}
