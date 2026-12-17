import { useState } from "react";
import { KEYS } from "./music";
import useSound from "./useSound";
import Wheel from "./components/Wheel";
import KeyInfo from "./components/KeyInfo";
import ChordChips from "./components/ChordChips";
import Piano from "./components/Piano";
import Quiz from "./components/Quiz";

export default function App() {
  const [selected, setSelected] = useState(0); // index into KEYS
  const key = KEYS[selected];
  const sound = useSound();

  function choose(i) {
    setSelected(i);
    sound.playScale(KEYS[i]);
  }

  return (
    <main className="mx-auto mt-3 max-w-[400px] rounded-[26px] bg-card p-4 pb-6 shadow-lg">
      <h1 className="sr-only">The Circle of Fifths</h1>

      <Wheel selected={selected} onSelect={choose} />

      <div className="mt-1.5 flex justify-center gap-4 text-[13px] text-[#5d574e]">
        <span><i className="mr-1.5 inline-block h-[9px] w-[9px] rounded-full bg-nat" />Natural (0)</span>
        <span><i className="mr-1.5 inline-block h-[9px] w-[9px] rounded-full bg-sharp" />Sharps (♯)</span>
        <span><i className="mr-1.5 inline-block h-[9px] w-[9px] rounded-full bg-flat" />Flats (♭)</span>
      </div>

      <hr className="mx-1 mb-4 mt-5 border-line" />

      <KeyInfo keyData={key} />
      <ChordChips key={selected} keyData={key} onPlay={(d) => sound.playChord(key, d)} />
      <Piano keyData={key} flashing={sound.flashing} onTap={sound.playNote} />

      <p className="mx-1 mb-4 mt-2.5 flex justify-between text-[13px] text-muted">
        <span>Tap any piano key to audition</span>
        <span className="font-mono">C4 — B4</span>
      </p>

      <button
        onClick={() => sound.playScale(key)}
        className="h-14 w-full rounded-2xl bg-[#1f1b19] text-[17px] font-semibold text-white active:scale-[0.985]"
      >
        <span className="mr-2.5 text-amber">▶</span>Play Scale
      </button>

      <Quiz />
      <p className="mt-3 text-center text-xs text-muted">{sound.status}</p>
    </main>
  );
}
