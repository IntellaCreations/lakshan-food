import { inkOn, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";
import { MotifArt } from "./motifs";

const H = { sachet: 290, box: 240, bag: 320 };

function outline(form: Product["form"], h: number) {
  if (form === "box") return `M0 0H200V${h}H0Z`;
  const teeth = 20, step = 200 / teeth;
  let d = "M0 6";
  for (let i = 0; i < teeth; i++) d += `L${i * step + step / 2} 0L${(i + 1) * step} 6`;
  // The sides pull in slightly where the filled middle meets the flat seals.
  d += `V24Q196 ${h / 2} 200 ${h - 24}V${h - 6}`;
  for (let i = teeth; i > 0; i--) d += `L${i * step - step / 2} ${h}L${(i - 1) * step} ${h - 6}`;
  return d + `V${h - 24}Q4 ${h / 2} 0 24Z`;
}

/** Shared lighting for every drawn pack. Rendered once, in the root layout. */
export function PackDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="foil" x1="0" x2="1" y1="0" y2="0.12">
          <stop offset="0" stopColor="#000" stopOpacity=".34" />
          <stop offset=".1" stopColor="#000" stopOpacity=".05" />
          <stop offset=".17" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".04" />
          <stop offset=".72" stopColor="#000" stopOpacity="0" />
          <stop offset=".84" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".91" stopColor="#000" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id="foil-v" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".2" />
          <stop offset=".14" stopColor="#fff" stopOpacity=".14" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset=".88" stopColor="#000" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <pattern id="crimp" width="5" height="22" patternUnits="userSpaceOnUse">
          <rect width="2" height="22" fill="#000" fillOpacity=".2" />
          <rect x="2" width="1.2" height="22" fill="#fff" fillOpacity=".28" />
        </pattern>
        <radialGradient id="ground">
          <stop offset="0" stopColor="#04170f" stopOpacity=".42" />
          <stop offset="1" stopColor="#04170f" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** A drawn stand-in for the real pack. Set `image` on the product to show a photo instead. */
export function Pack({
  product: p,
  size,
  ground = false,
  className,
  ...rest
}: { product: Product; size?: string; ground?: boolean; className?: string } & React.SVGProps<SVGSVGElement>) {
  if (p.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.image} alt="" className={cn("block h-auto object-contain", className)} />;
  }
  const h = H[p.form];
  const box = p.form === "box";
  const ink = inkOn(p.bg);
  const cy = h / 2 - 12;
  const wide = p.si.length > 9;
  const weight = size ?? p.sizes[0];
  const d = outline(p.form, h);
  return (
    <svg viewBox={`0 0 200 ${h}`} className={cn("block h-auto overflow-visible", className)} aria-hidden {...rest}>
      {ground && <ellipse cx="104" cy={h} rx="124" ry="15" fill="url(#ground)" />}
      {box && (
        <>
          <path d={`M200 0L224 -13V${h - 13}L200 ${h}Z`} fill={p.bg} />
          <path d={`M200 0L224 -13V${h - 13}L200 ${h}Z`} fill="#000" fillOpacity=".34" />
          <path d="M0 0L24 -13H224L200 0Z" fill={p.sun} />
        </>
      )}
      <path d={d} fill={p.bg} />
      <text x="100" y={box ? 38 : 58} textAnchor="middle" fill={ink} className="font-display" fontSize="33" fontWeight="800">
        {p.brand}
      </text>
      <g transform={`translate(100 ${cy}) scale(.9)`}>
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M-3.6 -58L0 -76L3.6 -58Z" fill={p.sun} transform={`rotate(${i * 15})`} />
        ))}
        <circle r="58" fill={p.sun} />
        <g transform="scale(.95)"><MotifArt name={p.motif} /></g>
      </g>
      <text x="100" y={h - (box ? 32 : 52)} textAnchor="middle" fill={ink} className="font-display" fontSize={wide ? 31 : 40} fontWeight="800">
        {p.si}
      </text>
      <text x="100" y={h - (box ? 12 : 32)} textAnchor="middle" fill={ink} className="font-sans" fontSize="14" fontWeight="600">
        {weight ? `${p.name}, ${weight}` : p.name}
      </text>
      {box ? (
        <path d={d} fill="url(#foil-v)" />
      ) : (
        <>
          <path d={d} fill="url(#foil)" />
          <path d={d} fill="url(#foil-v)" />
          <rect x="0" y="6" width="200" height="16" fill="url(#crimp)" />
          <rect x="0" y={h - 22} width="200" height="16" fill="url(#crimp)" />
          <path d="M22 62C17 120 19 180 25 226" stroke="#fff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      )}
    </svg>
  );
}
