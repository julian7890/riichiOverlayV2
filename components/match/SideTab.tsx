"use client";
import { useState } from "react";

export default function SideTab({ termsData, matchId }: any) {
  const [showTab, setShowTab] = useState(false);
  const [showingTerm, setShowingTerm] = useState(false);

  const toggleTab = (e: any) => {
    e.preventDefault();
    setShowTab(!showTab);
  };

  const updatePrisma = async (term: any) => {
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        body: JSON.stringify({
          id: matchId,
          updateData: { term },
        }),
      });
      const updatedData = await res.json();
      // console.log({ "Prisma database updated": updatedData });
    } catch (error) {
      console.log(error);
    }
  };

  const termHandler = (e: any) => {
    e.preventDefault();
    const definitionText = termsData.find(
      (data: any) => data.term == e.target.value
    ).definition;

    if (!showingTerm) {
      setShowingTerm(true);

      updatePrisma({
        term: e.target.value,
        definition: definitionText,
      });

      setTimeout(() => {
        updatePrisma({
          term: "",
          definition: "",
        });
        setShowingTerm(false);
      }, 10700);
    }
  };

  const terms: any = [];

  for (let element of termsData) {
    terms.push(
      <button
        key={element.term}
        className="w-fit h-fit bg-slate-600 hover:bg-slate-500 rounded-md px-3 py-1"
        value={element.term}
        onClick={termHandler}
      >
        {element.term}
      </button>
    );
  }

  return (
    <div
      className={`flex flex-wrap gap-2 absolute right-0 top-0 md:top-30 w-2/3 md:w-1/5 z-20 bg-[#605dfa] rounded-l-xl transition ease-in-out duration-300 ${
        showTab ? "" : "translate-x-full"
      }`}
    >
      <button
        className="absolute w-fit bg-[#605dfa] -translate-x-full rounded-l-xl p-4 pr-5 top-1 md:top-10 left-1"
        onClick={toggleTab}
      >
        Side Tab
      </button>
      <div className="p-4 pb-8">
        <div className="flex justify-center text-2xl p-4">Terms</div>
        <div className="flex flex-wrap gap-2">{terms}</div>
        {/* <div className="flex justify-center text-2xl p-4 text-center">
          Table 2 Scores Control
        </div>
        <button
          className="w-full bg-[#4900ae] text-white hover:bg-[#4900ff]"
          name="openT2Edit"
          onClick={(e) => {
            e.preventDefault();
            window.open(`/t2edit/${matchId}`, "_blank");
          }}
        >
          Open Controls Page
        </button>
        <div>
          <div className="flex justify-center text-2xl p-4 text-center">
            Commentator Page
          </div>
          <button
            className="w-full bg-[#4900ae] text-white hover:bg-[#4900ff]"
            name="openCommentator"
            onClick={(e) => {
              e.preventDefault();
              window.open(`/edit/${matchId}/commentator`, "_blank");
            }}
          >
            Open Commentator Page
          </button>
        </div> */}
      </div>
    </div>
  );
}
