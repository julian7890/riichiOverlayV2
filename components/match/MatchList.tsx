"use client";

import { useRouter } from "next/navigation";
import Button from "../ui/Button";

export default function MatchList(props: any) {
  const router = useRouter();

  const createMatchHandler = () => {
    router.push("/new");
  };

  const manualSubmitHandler = () => {
    router.push("/submit");
  };

  return (
    <div className="flex justify-around">
      <div>
        <div className="text-xl font-bold">Match List</div>
        <div className="py-2">{props.matchList}</div>
        <div className="flex flex-col gap-2">
        <Button onClick={createMatchHandler} text={"Create Match"} />
        <Button onClick={manualSubmitHandler} text={"Manual Submit"} />
        </div>
      </div>
    </div>
  );
}
