import Image from "next/image";
import { asset } from "@/lib/site";

const from = [315, 238] as const;
const places = [
  { name: "India", x: 838, y: 253, lift: 205, tag: [838, 253, 0, 50] },
  { name: "Singapore", x: 935, y: 337, lift: 10, tag: [935, 337, 0, 50] },
  { name: "Taiwan", x: 983, y: 248, lift: 265, tag: [983, 248, 76, 6] },
] as const;
const ramp = ["#431212", "#7a1d14", "#a5311a", "#cf5c30", "#e89a6b"];

/** Dot map with a ribbon of five strands from Florida to each current market. */
export function WorldMap() {
  return (
    <div className="overflow-clip sm:overflow-visible">
      <div className="relative ml-[-25%] w-[134%] sm:ml-0 sm:w-full">
        <Image src={asset("/img/world.svg")} alt="" width={1200} height={560} unoptimized className="w-full" />
        <svg role="img" aria-label="Map linking the United States with India, Singapore and Taiwan" viewBox="0 0 1200 560" className="absolute inset-0 w-full" fill="none" strokeLinecap="round">
          {places.map((p) =>
            ramp.map((c, i) => {
              const o = (i - 2) * 9;
              const mx = (from[0] + p.x) / 2;
              const up = p.name === "Singapore" ? 470 + o * 1.8 : 238 - p.lift - o * 1.8;
              const d = `M${from[0]} ${from[1]}C${mx - 130 + o} ${up} ${mx + 130 + o} ${up} ${p.x} ${p.y}`;
              return (
                <g key={p.name + c} stroke={c}>
                  <path d={d} strokeWidth="2.4" opacity="0.55" />
                  <path d={d} strokeWidth="3.4" className="flow" pathLength={550} style={{ animationDelay: `${-i * 0.35 - p.y / 90}s` }} />
                </g>
              );
            }),
          )}
          {[{ name: "Florida", x: from[0], y: from[1], tag: [from[0], from[1], -14, 50] as const }, ...places].map((p) => (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r="14" fill="#fcf8f2" />
              <circle cx={p.x} cy={p.y} r="8.5" fill="#a5311a" />
              <text x={p.tag[0] + p.tag[2]} y={p.tag[1] + p.tag[3]} textAnchor="middle" fontWeight="700" className="text-[37px] sm:text-[25px]" fill="#431212" stroke="#fcf8f2" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">{p.name}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
