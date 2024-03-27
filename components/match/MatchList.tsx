"use client";

import { useRouter } from "next/navigation";
import Button from "../ui/Button";

export default function MatchList(props: any) {
  const router = useRouter();

  const createMatchHandler = () => {
    router.push("/new");
  };

  return (
    <div className="flex justify-around">
      <div>
        <div className="text-xl font-bold">Match List</div>
        <div className="text-center py-2">{props.matchList}</div>
        <Button onClick={createMatchHandler} text={"Create Match"} />
      </div>
    </div>
  );
}
