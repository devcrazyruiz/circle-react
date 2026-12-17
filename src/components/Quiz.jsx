import { useState } from "react";
import { KEYS } from "../music";

const QUIZ_LEN = 10;

function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function accLabel(n) {
  if (n === 0) return "No sharps or flats";
  const c = Math.abs(n);
  return c + (n > 0 ? " sharp" : " flat") + (c > 1 ? "s" : "");
}

function newQuestion() {
  const i = Math.floor(Math.random() * 12);
  const k = KEYS[i];
  const type = Math.floor(Math.random() * 4);
  let text, answer, pool;
  if (type === 0) {
    text = "How many sharps or flats does " + k.name + " major have?";
    answer = accLabel(k.acc);
    pool = KEYS.map((x) => accLabel(x.acc));
  } else if (type === 1) {
    text = "Which major key has " + accLabel(k.acc).toLowerCase() + "?";
    answer = k.name;
    pool = KEYS.map((x) => x.name);
  } else if (type === 2) {
    text = "What is the relative minor of " + k.name + " major?";
    answer = k.minor;
    pool = KEYS.map((x) => x.minor);
  } else {
    // F♯ is skipped: its fifth is C♯, which the wheel writes as D♭
    const j = i === 6 ? 0 : i;
    text = "Which key is a fifth above " + KEYS[j].name + " major?";
    answer = KEYS[(j + 1) % 12].name;
    pool = KEYS.map((x) => x.name);
  }
  const wrong = shuffle([...new Set(pool)].filter((x) => x !== answer)).slice(0, 3);
  return { text, answer, options: shuffle([...wrong, answer]) };
}

export default function Quiz() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(null);
  const [num, setNum] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  function start() {
    setNum(1);
    setScore(0);
    setDone(false);
    setPicked(null);
    setQ(newQuestion());
  }

  function toggle() {
    if (!open) start();
    setOpen(!open);
  }

  function choose(o) {
    if (picked !== null) return;
    setPicked(o);
    if (o === q.answer) setScore((s) => s + 1);
  }

  function next() {
    if (done) return start();
    if (num >= QUIZ_LEN) return setDone(true);
    setNum((n) => n + 1);
    setQ(newQuestion());
    setPicked(null);
  }

  function optionStyle(o) {
    if (picked === null) return "border-transparent bg-[#f6f3ea]";
    if (o === q.answer) return "border-[#5f8a5a] bg-[#e4f1e0]";
    if (o === picked) return "border-sharp bg-[#f8e2dc]";
    return "border-transparent bg-[#f6f3ea]";
  }

  const verdict =
    score >= 9
      ? "Excellent. You know the circle well."
      : score >= 6
      ? "Good work. A little more practice and it will stick."
      : "Tap through the keys on the wheel, then try again.";

  return (
    <div className="mt-3">
      <button
        onClick={toggle}
        className="h-[52px] w-full rounded-2xl border-2 border-ink text-base font-semibold text-ink active:scale-[0.985]"
      >
        {open ? "Close quiz" : "Test yourself"}
      </button>

      {open && q && (
        <section className="mt-3.5 rounded-2xl border border-line bg-white p-4 text-center">
          <p className="mb-2 font-mono text-xs tracking-wider text-muted">
            {done ? "Finished" : "Question " + num + " of " + QUIZ_LEN + " · Score " + score}
          </p>
          <h3 className="mb-3.5 font-serif text-xl font-semibold leading-tight">
            {done ? "You scored " + score + " out of " + QUIZ_LEN : q.text}
          </h3>

          {!done && (
            <div className="grid grid-cols-2 gap-2">
              {q.options.map((o) => (
                <button
                  key={o}
                  onClick={() => choose(o)}
                  className={"min-h-[52px] rounded-xl border-2 px-1.5 py-2.5 font-serif text-base " + optionStyle(o)}
                >
                  {o}
                </button>
              ))}
            </div>
          )}

          <p className="mt-3 min-h-[1.4em] text-[15px]">
            {done
              ? verdict
              : picked === null
              ? ""
              : picked === q.answer
              ? "Correct!"
              : "Not quite. The answer is " + q.answer + "."}
          </p>

          {(picked !== null || done) && (
            <button onClick={next} className="mt-2.5 rounded-xl bg-[#1f1b19] px-5 py-2.5 text-[15px] font-semibold text-white">
              {done ? "Try again" : num >= QUIZ_LEN ? "See my score" : "Next question"}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
