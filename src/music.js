// pc = pitch class (C=0, C#=1 ... B=11); acc: + sharps, - flats
export const KEYS = [
  { name: "C", pc: 0, acc: 0, minor: "Am" },
  { name: "G", pc: 7, acc: 1, minor: "Em" },
  { name: "D", pc: 2, acc: 2, minor: "Bm" },
  { name: "A", pc: 9, acc: 3, minor: "F♯m" },
  { name: "E", pc: 4, acc: 4, minor: "C♯m" },
  { name: "B", pc: 11, acc: 5, minor: "G♯m" },
  { name: "F♯", pc: 6, acc: 6, minor: "D♯m" },
  { name: "D♭", pc: 1, acc: -5, minor: "B♭m" },
  { name: "A♭", pc: 8, acc: -4, minor: "Fm" },
  { name: "E♭", pc: 3, acc: -3, minor: "Cm" },
  { name: "B♭", pc: 10, acc: -2, minor: "Gm" },
  { name: "F", pc: 5, acc: -1, minor: "Dm" },
];

export const STEPS = [0, 2, 4, 5, 7, 9, 11]; // major scale in half steps
export const ROMAN = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];
export const QUALITY = ["", "m", "m", "", "", "m", "°"];
export const WHITES = [[0, "C"], [2, "D"], [4, "E"], [5, "F"], [7, "G"], [9, "A"], [11, "B"]];
export const BLACKS = [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5]]; // [pc, white key to its left]

const LETTERS = "CDEFGAB";
const NATURAL = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SHARP_ORDER = ["F", "C", "G", "D", "A", "E", "B"];
const FLAT_ORDER = ["B", "E", "A", "D", "G", "C", "F"];

// The 7 note names of a major scale, spelled correctly (e.g. D♭ E♭ F G♭ A♭ B♭ C)
export function spellScale(key) {
  const start = LETTERS.indexOf(key.name[0]);
  return STEPS.map((step, d) => {
    const letter = LETTERS[(start + d) % 7];
    const target = (key.pc + step) % 12;
    const diff = ((target - NATURAL[letter] + 18) % 12) - 6;
    return letter + (diff === 1 ? "♯" : diff === -1 ? "♭" : "");
  });
}

// "No sharps or flats", "1 Sharp", "5 Flats"
export function describe(n) {
  if (n === 0) return "No sharps or flats";
  const c = Math.abs(n);
  return c + (n > 0 ? " Sharp" : " Flat") + (c > 1 ? "s" : "");
}

// "F♯, C♯, G♯" for 3 sharps
export function signature(n) {
  if (n === 0) return "none";
  const order = n > 0 ? SHARP_ORDER : FLAT_ORDER;
  return order.slice(0, Math.abs(n)).map((l) => l + (n > 0 ? "♯" : "♭")).join(", ");
}

// Chord names for the 7 chords of a key, e.g. ["C", "Dm", "Em", "F", "G", "Am", "B°"]
export function chordNames(key) {
  return spellScale(key).map((root, d) => root + QUALITY[d]);
}

// Semitones above the root for scale degree k (k can go past 6)
export function degreeSemis(k) {
  return STEPS[k % 7] + 12 * Math.floor(k / 7);
}
