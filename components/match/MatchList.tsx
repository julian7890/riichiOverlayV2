"use client";

import { useRouter } from "next/navigation";
import Button from "../ui/Button";
import { useState } from "react";

export default function MatchList(props: any) {
  const router = useRouter();
  const [page, setPage] = useState(0);
  const MATCH_PER_PAGE = 5;
  const offset = page * MATCH_PER_PAGE;
  const pageMax = Math.ceil(props.matchList.length / MATCH_PER_PAGE);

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
        <div className="py-2">
          {props.matchList.slice(offset, offset + MATCH_PER_PAGE)}
        </div>
        <div className="w-full flex justify-around pb-4">
          <button
            className="bg-blue-400 px-2 rounded-md text-blue-100"
            onClick={(e) => {
              e.preventDefault();
              setPage(page - 1);
            }}
            disabled={page == 0}
          >
            &#10094;
          </button>
          {page + 1}
          <button
            className="bg-blue-400 px-2 rounded-md text-blue-100"
            onClick={(e) => {
              e.preventDefault();
              setPage(page + 1);
            }}
            disabled={page + 1 == pageMax}
          >
            &#10095;
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <Button onClick={createMatchHandler} text={"Create Match"} />
          <Button onClick={manualSubmitHandler} text={"Manual Submit"} />
        </div>
      </div>
    </div>
  );
}
