import { KEYS } from "../music";

const CX = 170, CY = 170, R = 132, MR = 90;

function pos(i, r) {
  const a = ((-90 + i * 30) * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
}

export default function Wheel({ selected, onSelect }) {
  const key = KEYS[selected];
  const sub =
    key.acc === 0
      ? "NATURAL"
      : Math.abs(key.acc) + (key.acc > 0 ? " SHARP" : " FLAT") + (Math.abs(key.acc) > 1 ? "S" : "");

  return (
    <svg viewBox="0 0 340 340" role="group" aria-label="Circle of fifths" className="mx-auto block w-full max-w-[340px]">
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#d9d2c0" strokeDasharray="2 4" />
      <circle cx={CX} cy={CY} r={MR} fill="none" className="stroke-line" />

      {KEYS.map((k, i) => {
        const a = pos(i, 48), b = pos(i, R);
        return <line key={k.name} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#ece7da" />;
      })}

      <circle cx={CX} cy={CY} r={48} fill="#f3efe5" stroke="#e0d9c8" />
      <text x={CX} y={CY + 6} textAnchor="middle" className="fill-ink font-serif text-[34px] font-semibold">
        {key.name}
      </text>
      <text x={CX} y={CY + 24} textAnchor="middle" className="fill-muted font-mono text-[10px] tracking-[0.18em]">
        {sub}
      </text>

      {/* relative minors (inner ring) */}
      {KEYS.map((k, i) => {
        const p = pos(i, MR);
        return (
          <g key={k.minor} onClick={() => onSelect(i)} className="cursor-pointer">
            <circle cx={p.x} cy={p.y} r={15} fill="transparent" />
            <text
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="central"
              style={{ paintOrder: "stroke" }}
              className={
                "stroke-card pointer-events-none text-xs " +
                (i === selected ? "fill-ink font-bold" : "fill-muted")
              }
              strokeWidth={5}
            >
              {k.minor}
            </text>
          </g>
        );
      })}

      {/* major keys (outer ring) */}
      {KEYS.map((k, i) => {
        const p = pos(i, R);
        const active = i === selected;
        const ring = k.acc > 0 ? "stroke-sharp" : k.acc < 0 ? "stroke-flat" : "stroke-nat";
        return (
          <g
            key={k.name}
            role="button"
            tabIndex={0}
            aria-label={k.name + " major"}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(i);
              }
            }}
            className="cursor-pointer outline-none"
          >
            <circle cx={p.x} cy={p.y} r={28} fill="none" stroke="#dd9f26" strokeWidth={1.5} opacity={active ? 0.55 : 0} />
            <circle
              cx={p.x}
              cy={p.y}
              r={22}
              strokeWidth={active ? 2.5 : 2}
              className={active ? "fill-amber stroke-[#a8730f]" : "fill-white " + ring}
            />
            <text
              x={p.x}
              y={p.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              className="pointer-events-none fill-ink font-serif text-[19px]"
            >
              {k.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
