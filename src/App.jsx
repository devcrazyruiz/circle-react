import { useState } from "react";
import { KEYS } from "./music";
import Wheel from "./components/Wheel";
import KeyInfo from "./components/KeyInfo";
import ChordChips from "./components/ChordChips";
import Piano from "./components/Piano";

export default function App() {
  const [selected, setSelected] = useState(0); // index into KEYS
  const key = KEYS[selected];

  return (
    <main className="mx-auto mt-3 max-w-[400px] rounded-[26px] bg-card p-4 pb-6 shadow-lg">
      <h1 className="sr-only">The Circle of Fifths</h1>

      <Wheel selected={selected} onSelect={setSelected} />

      <div className="mt-1.5 flex justify-center gap-4 text-[13px] text-[#5d574e]">
        <span><i className="mr-1.5 inline-block h-[9px] w-[9px] rounded-full bg-nat" />Natural (0)</span>
        <span><i className="mr-1.5 inline-block h-[9px] w-[9px] rounded-full bg-sharp" />Sharps (♯)</span>
        <span><i className="mr-1.5 inline-block h-[9px] w-[9px] rounded-full bg-flat" />Flats (♭)</span>
      </div>

      <hr className="mx-1 mb-4 mt-5 border-line" />

      <KeyInfo keyData={key} />
      <ChordChips key={selected} keyData={key} />
      <Piano keyData={key} />
      <p className="mt-2.5 px-1 text-[13px] text-muted">Sound is coming in the next step.</p>
    </main>
  );
}
