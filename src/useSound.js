import { useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { STEPS, degreeSemis } from "./music";

export default function useSound() {
  const sampler = useRef(null);
  const timers = useRef([]);
  const [status, setStatus] = useState("Loading grand piano...");
  const [flashing, setFlashing] = useState([]); // pitch classes lit orange

  useEffect(() => {
    let cancelled = false;
    const s = new Tone.Sampler({
      urls: {
        A2: "A2.mp3", C3: "C3.mp3", "D#3": "Ds3.mp3", "F#3": "Fs3.mp3",
        A3: "A3.mp3", C4: "C4.mp3", "D#4": "Ds4.mp3", "F#4": "Fs4.mp3",
        A4: "A4.mp3", C5: "C5.mp3", "D#5": "Ds5.mp3", "F#5": "Fs5.mp3",
        A5: "A5.mp3",
      },
      baseUrl: "https://tonejs.github.io/audio/salamander/",
      release: 1.2,
      onload: () => {
        if (!cancelled) setStatus("Grand piano ready");
      },
    }).toDestination();
    sampler.current = s;

    Tone.loaded().catch(() => {
      if (!cancelled) setStatus("Couldn't load the piano sounds. Check your internet and refresh.");
    });

    return () => {
      cancelled = true;
      timers.current.forEach(clearTimeout);
      s.dispose();
    };
  }, []);

  function flash(pc) {
    setFlashing((f) => [...f, pc]);
    setTimeout(() => setFlashing((f) => f.filter((x) => x !== pc)), 280);
  }

  // Wait for the tap to unlock audio AND for the piano recordings to load
  async function ready() {
    await Tone.start();
    await Tone.loaded();
  }

  function hit(midi, when, dur, velocity) {
    const note = Tone.Frequency(midi, "midi").toNote();
    sampler.current.triggerAttackRelease(note, dur, when, velocity);
  }

  async function playScale(key) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    await ready();
    const t0 = Tone.now() + 0.05;
    STEPS.concat([12]).forEach((s, i) => {
      hit(60 + key.pc + s, t0 + i * 0.4, 1.4, 0.7);
      timers.current.push(setTimeout(() => flash((key.pc + s) % 12), 60 + i * 400));
    });
  }

  async function playChord(key, d) {
    await ready();
    const t0 = Tone.now() + 0.05;
    [d, d + 2, d + 4].forEach((k, i) => {
      const semis = degreeSemis(k);
      hit(60 + key.pc + semis, t0 + i * 0.03, 2.2, 0.6); // tiny stagger sounds more natural
      flash((key.pc + semis) % 12);
    });
  }

  async function playNote(pc) {
    flash(pc);
    await ready();
    hit(60 + pc, Tone.now() + 0.02, 1.8, 0.75);
  }

  return { status, flashing, playScale, playChord, playNote };
}
