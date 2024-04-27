import Image from "next/image";
import logoImg from "@/public/resources/img/N-league.png";
import { Anton } from "next/font/google";
import Link from "next/link";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
});

export default function Title() {
  return (
    <div className="flex justify-center items-center">
      <Link href={"/"} prefetch={false} className="no-underline text-white">
        <div className="flex items-center p-4">
          <div className="h-28 w-28 relative">
            <Image fill src={logoImg} alt="nLeague Logo" sizes="33vw" priority/>
          </div>
          <div className={`${anton.className} text-4xl`}>NLeague Overlay v2.0</div>
        </div>
      </Link>
    </div>
  );
}
