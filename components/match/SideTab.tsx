import { useState } from "react";

export default function SideTab({ termsData, matchId, onTermHandler }: any) {
  const [showTab, setShowTab] = useState(false);
  const [showingTerm, setShowingTerm] = useState(false);

  const toggleTab = (e: any) => {
    e.preventDefault();
    setShowTab(!showTab);
  };

  const termHandler = (e: any) => {
    e.preventDefault();
    const definitionText = termsData.find(
      (data: any) => data.term == e.target.value
    ).definition;

    if (!showingTerm) {
      setShowingTerm(true);
      onTermHandler({
        term: e.target.value,
        definition: definitionText,
      });
      setTimeout(() => {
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
      className={`flex flex-wrap gap-2 p-4 absolute right-0 top-40 w-1/5 z-20 bg-[#56005a] rounded-l-xl transition ease-in-out duration-300 ${
        showTab ? "" : "translate-x-full"
      }`}
    >
      <button
        className="absolute w-fit bg-[#56005a] -translate-x-full rounded-l-xl p-4 pr-8"
        onClick={toggleTab}
      >
        Side Tab
      </button>
      <div>
        <div className="flex justify-center text-2xl p-4">Terms</div>
        <div className="flex flex-wrap gap-2">{terms}</div>
        <div className="flex justify-center text-2xl p-4">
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
      </div>
    </div>
  );
}
