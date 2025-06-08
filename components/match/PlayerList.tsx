"use client";

import React, { useRef, useState } from "react";
import Button from "../ui/Button";
import { register } from "@/actions/register";
import { getPlayerList } from "@/actions/getPlayerList";

export default function PlayerList({ playerData }: any) {
  const [page, setPage] = useState(0);
  const PLAYER_PER_PAGE = 10;
  const offset = page * PLAYER_PER_PAGE;
  const pageMax = Math.ceil(playerData.length / PLAYER_PER_PAGE);
  const [playerList, setPlayerList] = useState(playerData);

  const inputRef = useRef<HTMLInputElement>(null);

  const registerPlayer = async () => {
    const player = inputRef.current!.value;

    const res = await register(player);
    if (res) {
      inputRef.current!.value = "";
      const updateList = await getPlayerList();
      setPlayerList(updateList);
    }
  };

  return (
    <div className="flex justify-around">
      <div>
        <div className="text-xl font-bold">Registered Players</div>
        <div className="py-2 flex flex-col">
          {playerList
            .slice(offset, offset + PLAYER_PER_PAGE)
            .map((player: any) => {
              return <div key={player.name}>{player.name}</div>;
            })}
        </div>
        <div className="w-full flex justify-around pb-4">
          <button
            className={`${
              page == 0 ? "bg-gray-400" : "bg-blue-400"
            } px-2 rounded-md text-blue-100`}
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
            className={`${
              page + 1 == pageMax ? "bg-gray-400" : "bg-blue-400"
            } px-2 rounded-md text-blue-100`}
            onClick={(e) => {
              e.preventDefault();
              setPage(page + 1);
            }}
            disabled={page + 1 == pageMax}
          >
            &#10095;
          </button>
        </div>

        <form className="flex flex-col gap-2">
          <div className="p-4">
            <div>Player Name</div>
            <input
              ref={inputRef}
              type="text"
              id="player"
              className="text-black px-2"
            />
          </div>
          <Button onClick={registerPlayer} text={"Register Player"} />
        </form>
      </div>
    </div>
  );
}
