import Image from "next/image";
import logoImg from "@/public/resources/img/RATCHINOMI_AV_med.webp";
import { Anton } from "next/font/google";
import Link from "next/link";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: 'swap'
});

export default function Title() {
  return (
    <div className="flex justify-center items-center">
      <Link href={"/"} prefetch={false} className="no-underline text-white">
        <div className="flex items-center p-4">
          <div className="h-auto w-28 flex justify-center relative">
            <Image
              src={logoImg}
              className="w-auto h-auto p-4"
              alt="nLeague Logo"
              priority
            />
          </div>
          <div className={`${anton.className} text-4xl`}>
            Riichi Overlay v2.0
          </div>
        </div>
      </Link>
    </div>
  );
}
