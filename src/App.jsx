import { useState } from "react";
import { KEYS, ROMAN, spellScale, describe, signature, chordNames } from "./music";

export default function App() {
  const [selected, setSelected] = useState(0); // index into KEYS
  const key = KEYS[selected];

  return (
    <main className="mx-auto mt-6 max-w-sm rounded-3xl bg-card p-5 shadow-lg">
      <h1 className="text-center font-serif text-2xl font-semibold">Music logic test</h1>

      <div className="mt-4 grid grid-cols-6 gap-2">
        {KEYS.map((k, i) => (
          <button
            key={k.name}
            onClick={() => setSelected(i)}
            className={
              "rounded-full border-2 py-2 font-serif " +
              (k.acc > 0 ? "border-sharp" : k.acc < 0 ? "border-flat" : "border-nat") +
              (i === selected ? " bg-amber" : " bg-white")
            }
          >
            {k.name}
          </button>
        ))}
      </div>

      <h2 className="mt-5 font-serif text-3xl font-semibold">{key.name} Major</h2>
      <p className="text-muted">Relative minor: {key.minor}</p>
      <p className="mt-2 font-mono text-sm">{describe(key.acc)}</p>
      <p className="font-mono text-sm">Key signature: {signature(key.acc)}</p>
      <p className="mt-3 font-serif text-lg tracking-widest text-sharp">
        {spellScale(key).join("  ")}
      </p>

      <ul className="mt-3 grid grid-cols-7 gap-1 text-center">
        {chordNames(key).map((c, d) => (
          <li key={d} className="rounded-lg bg-page py-1">
            <small className="block font-mono text-xs text-muted">{ROMAN[d]}</small>
            <b className="font-serif">{c}</b>
          </li>
        ))}
      </ul>
    </main>
  );
}
