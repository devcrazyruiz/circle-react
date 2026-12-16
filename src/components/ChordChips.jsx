import { useState } from "react";
import { ROMAN, chordNames } from "../music";

export default function ChordChips({ keyData, onPlay }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mb-4 grid grid-cols-7 gap-1.5">
      {chordNames(keyData).map((c, d) => (
        <button
          key={d}
          onClick={() => {
            setActive(d);
            onPlay(d);
          }}
          className={
            "rounded-[10px] border pb-2 pt-2 " +
            (d === active ? "border-[#e6b45a] bg-[#f9ecd0]" : "border-transparent bg-[#f1eee6]")
          }
        >
          <small className="block font-mono text-[11px] text-muted">{ROMAN[d]}</small>
          <b className="mt-0.5 block font-serif text-[15px] font-medium">{c}</b>
        </button>
      ))}
    </div>
  );
}
