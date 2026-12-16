import { describe, signature } from "../music";

export default function KeyInfo({ keyData }) {
  const { name, minor, acc } = keyData;
  const badge =
    acc > 0
      ? "border-[#efd3c7] bg-[#fbefe9] text-sharp"
      : acc < 0
      ? "border-[#cfdceb] bg-[#eaf0f7] text-flat"
      : "border-[#d3dcd6] bg-[#edf1ee] text-nat";

  return (
    <div>
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="inline font-serif text-[31px] font-semibold">{name} Major</h2>
          <span className="ml-2.5 text-[15px] text-muted">Rel. {minor.slice(0, -1)} Minor</span>
        </div>
        <span className={"whitespace-nowrap rounded-lg border px-3.5 py-2 font-mono text-sm " + badge}>
          {describe(acc)}
        </span>
      </div>
      <p className="mx-1 mb-4 mt-2.5 font-mono text-sm text-[#5d574e]">Key signature: {signature(acc)}</p>
    </div>
  );
}
