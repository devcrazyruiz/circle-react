import { STEPS, WHITES, BLACKS, spellScale } from "../music";

const W = 100 / 7; // width of one white key, in percent

export default function Piano({ keyData }) {
  // pitch class -> note name, for the notes in the selected scale
  const on = new Map();
  spellScale(keyData).forEach((name, d) => on.set((keyData.pc + STEPS[d]) % 12, name));

  return (
    <div className="relative rounded-2xl bg-[#1f1b19] px-2.5 pb-3 pt-[18px] shadow-lg">
      <div className="absolute left-2.5 right-2.5 top-2 h-[7px] rounded-sm bg-[#7a2a2a]" />
      <div className="relative h-[150px]">
        {WHITES.map(([pc, letter], i) => (
          <div
            key={pc}
            style={{ left: i * W + "%", width: W + "%" }}
            className={
              "absolute top-0 h-full rounded-b-lg border-r border-[#cdc5b2] bg-gradient-to-b " +
              (on.has(pc) ? "from-[#f6dfa4] to-[#ecc063]" : "from-white to-[#ede7d8]")
            }
          >
            <span
              className={
                "absolute inset-x-0 bottom-2.5 text-center font-mono text-[13px] " +
                (on.has(pc) ? "font-bold text-[#3a2a12]" : "text-[#a39b8c]")
              }
            >
              {on.get(pc) || letter}
            </span>
          </div>
        ))}

        {BLACKS.map(([pc, w]) => (
          <div
            key={pc}
            style={{ left: (w + 1) * W - W * 0.3 + "%", width: W * 0.6 + "%" }}
            className={
              "absolute top-0 z-10 h-[62%] rounded-b-md bg-gradient-to-b shadow-md " +
              (on.has(pc) ? "from-[#efb445] to-[#cf8f1d]" : "from-[#34302c] to-[#0f0d0c]")
            }
          >
            <span
              className={
                "absolute inset-x-0 bottom-2.5 text-center font-mono text-[11px] " +
                (on.has(pc) ? "font-bold text-[#2e1f08]" : "text-[#cfc8ba]")
              }
            >
              {on.get(pc) || ""}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
