import { useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { STEPS, degreeSemis } from "./music";

export default function useSound() {
  const sampler = useRef(null);
  const synth = useRef(null);
  const timers = useRef([]);
  const [status, setStatus] = useState("Loading grand piano...");
  const [flashing, setFlashing] = useState([]); // pitch classes lit orange

  useEffect(() => {
    synth.current = new Tone.PolySynth(Tone.Synth).toDestination();
    synth.current.volume.value = -8;
    sampler.current = new Tone.Sampler({
      urls: {
        A2: "A2.mp3", C3: "C3.mp3", "D#3": "Ds3.mp3", "F#3": "Fs3.mp3",
        A3: "A3.mp3", C4: "C4.mp3", "D#4": "Ds4.mp3", "F#4": "Fs4.mp3",
        A4: "A4.mp3", C5: "C5.mp3", "D#5": "Ds5.mp3", "F#5": "Fs5.mp3",
        A5: "A5.mp3",
      },
      baseUrl: "https://tonejs.github.io/audio/salamander/",
      release: 1,
      onload: () => setStatus("Grand piano ready"),
    }).toDestination();

    return () => {
      timers.current.forEach(clearTimeout);
      sampler.current.dispose();
      synth.current.dispose();
    };
  }, []);

  function flash(pc) {
    setFlashing((f) => [...f, pc]);
    setTimeout(() => setFlashing((f) => f.filter((x) => x !== pc)), 280);
  }

  function hit(midi, when, dur) {
    const note = Tone.Frequency(midi, "midi").toNote();
    if (sampler.current.loaded) sampler.current.triggerAttackRelease(note, dur, when);
    else synth.current.triggerAttackRelease(note, Math.min(dur, 0.4), when);
  }

  async function playScale(key) {
    await Tone.start(); // browsers need a tap before sound is allowed
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const t0 = Tone.now() + 0.05;
    STEPS.concat([12]).forEach((s, i) => {
      hit(60 + key.pc + s, t0 + i * 0.35, 0.9);
      timers.current.push(setTimeout(() => flash((key.pc + s) % 12), 60 + i * 350));
    });
  }

  async function playChord(key, d) {
    await Tone.start();
    const t0 = Tone.now() + 0.05;
    [d, d + 2, d + 4].forEach((k) => {
      const semis = degreeSemis(k);
      hit(60 + key.pc + semis, t0, 1.6);
      flash((key.pc + semis) % 12);
    });
  }

  async function playNote(pc) {
    await Tone.start();
    flash(pc);
    hit(60 + pc, Tone.now() + 0.02, 1.2);
  }

  return { status, flashing, playScale, playChord, playNote };
}
