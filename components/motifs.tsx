import type { Motif } from "@/lib/products";

const G = "#0b3d2e", R = "#c1201b", Y = "#f8b400", W = "#ffffff", M = "#7a2e16", L = "#5e9c3a", P = "#ee8c80";
const turn = (n: number) => Array.from({ length: n }, (_, i) => (360 / n) * i);

const Leaf = ({ t, c = L }: { t: string; c?: string }) => (
  <g transform={t}>
    <path d="M0 0C10 -10 10 -26 0 -36C-10 -26 -10 -10 0 0Z" fill={c} />
    <path d="M0 -4V-30" stroke={W} strokeWidth="1.6" />
  </g>
);

const Chilli = ({ t }: { t: string }) => (
  <g transform={t}>
    <path d="M-9 -30C-16 0 -6 28 20 38C6 22 8 -4 9 -30Z" fill={R} />
    <path d="M-10 -28C-6 -36 6 -36 10 -28L0 -24Z" fill={G} />
    <path d="M0 -33C0 -42 5 -45 9 -46" stroke={G} strokeWidth="4" fill="none" />
  </g>
);

const Drumstick = ({ t }: { t: string }) => (
  <g transform={t}>
    <rect x="-5" y="8" width="10" height="34" fill={W} />
    <circle cx="-6" cy="43" r="7" fill={W} />
    <circle cx="6" cy="43" r="7" fill={W} />
    <path d="M0 -44C24 -44 30 -18 20 0C14 12 8 16 7 22H-7C-8 16 -14 12 -20 0C-30 -18 -24 -44 0 -44Z" fill={M} />
    <path d="M-12 -28C-16 -20 -15 -12 -12 -6" stroke={P} strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
);

const Cup = ({ c }: { c: string }) => (
  <>
    <path d="M-34 -4H26C26 24 16 38 -4 38C-24 38 -34 24 -34 -4Z" fill={c} />
    <path d="M25 4C44 0 44 24 20 24" stroke={c} strokeWidth="7" fill="none" />
    <path d="M-40 44H32" stroke={c} strokeWidth="6" />
    <path d="M-18 -14C-26 -24 -10 -30 -18 -42M0 -14C-8 -24 8 -30 0 -42" stroke={c} strokeWidth="5" fill="none" />
  </>
);

/** Flat two and three colour drawings, sized to fit a circle with a radius of 52. */
export function MotifArt({ name }: { name: Motif }) {
  switch (name) {
    case "chicken":
      return <Drumstick t="rotate(38)" />;
    case "currychicken":
      return (
        <>
          <Leaf t="translate(-8 34) rotate(-58) scale(1.15)" />
          <Leaf t="translate(-4 36) rotate(-22) scale(1.05)" />
          <Drumstick t="translate(6 -4) rotate(38) scale(.86)" />
        </>
      );
    case "curry":
      return (
        <>
          <path d="M0 48C-4 16 0 -10 14 -44" stroke={G} strokeWidth="4" fill="none" />
          <Leaf t="translate(14 -36) rotate(20) scale(.7)" />
          {[34, 12, -10].map((y, i) => (
            <g key={y}>
              <Leaf t={`translate(${i * 3 - 1} ${y}) rotate(-62)`} />
              <Leaf t={`translate(${i * 3 - 1} ${y}) rotate(66)`} />
            </g>
          ))}
        </>
      );
    case "prawn":
      return (
        <g fill="none">
          <path d="M22 -26C-22 -40 -44 4 -14 28" stroke={R} strokeWidth="25" />
          <path d="M-14 28C-2 36 8 36 18 32" stroke={R} strokeWidth="13" />
          <path d="M16 32L42 20L36 34L44 46Z" fill={R} />
          <path d="M20 -39L46 -24L20 -14Z" fill={R} />
          <path d="M-2 -40L-6 -18M-22 -32L-14 -12M-38 -12L-18 -2M-40 12L-18 8M-28 32L-12 16" stroke={W} strokeWidth="3" />
          <path d="M40 -26C54 -40 30 -52 12 -48M40 -22C58 -12 50 6 40 10" stroke={R} strokeWidth="3" />
          <path d="M-8 -8L10 0M-12 4L6 12M-6 16L10 20" stroke={R} strokeWidth="4" />
          <circle cx="24" cy="-28" r="3.6" fill={W} />
        </g>
      );
    case "fish":
      return (
        <>
          <path d="M-46 0C-26 -34 14 -32 28 0C14 32 -26 34 -46 0Z" fill={G} />
          <path d="M22 0L48 -24V24Z" fill={G} />
          <path d="M-22 -24C-12 -10 -12 10 -22 24" stroke={W} strokeWidth="3.5" fill="none" />
          <path d="M-8 -14Q0 -7 -8 0Q0 7 -8 14M6 -12Q14 -6 6 0Q14 6 6 12" stroke={Y} strokeWidth="3.5" fill="none" />
          <circle cx="-31" cy="-5" r="4" fill={W} />
        </>
      );
    case "mutton":
      return (
        <>
          <path d="M-10 -16C-18 -50 -46 -44 -44 -14M10 -16C18 -50 46 -44 44 -14" stroke={G} strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M-16 -8L-40 4L-16 10ZM16 -8L40 4L16 10Z" fill={M} />
          <path d="M-20 -18C-10 -26 10 -26 20 -18C20 6 14 34 0 38C-14 34 -20 6 -20 -18Z" fill={M} />
          <path d="M-7 36L0 52L7 36Z" fill={G} />
          <circle cx="-9" cy="-3" r="3.4" fill={W} />
          <circle cx="9" cy="-3" r="3.4" fill={W} />
          <path d="M-6 24L0 29L6 24" stroke={W} strokeWidth="3" fill="none" />
        </>
      );
    case "polos":
      return (
        <g transform="rotate(14)">
          <path d="M0 -34C-2 -44 4 -50 12 -52" stroke={M} strokeWidth="6" fill="none" />
          <ellipse rx="31" ry="40" cy="4" fill={L} />
          {[-24, -12, 0, 12, 24, 34].map((y, r) =>
            [-22, -11, 0, 11, 22].map((x) => {
              const px = x + (r % 2 ? 5.5 : 0);
              if ((px / 27) ** 2 + ((y - 4) / 35) ** 2 > 0.95) return null;
              return <path key={`${x}${y}`} d={`M${px} ${y - 5}l4.6 5l-4.6 5l-4.6 -5Z`} fill={G} />;
            })
          )}
        </g>
      );
    case "dadamas":
      return (
        <>
          <g stroke={G} strokeWidth="6" fill="none" strokeLinecap="round">
            <path d="M-8 -6C-14 -20 -34 -20 -34 -46M-27 -24L-46 -30M-18 -17L-16 -40" />
            <path d="M8 -6C14 -20 34 -20 34 -46M27 -24L46 -30M18 -17L16 -40" />
          </g>
          <path d="M-14 0L-38 -2L-18 12ZM14 0L38 -2L18 12Z" fill={M} />
          <path d="M-15 -8C-8 -13 8 -13 15 -8C18 12 10 40 0 46C-10 40 -18 12 -15 -8Z" fill={M} />
          <ellipse cy="40" rx="6" ry="4.5" fill={G} />
          <circle cx="-9" cy="8" r="3" fill={W} />
          <circle cx="9" cy="8" r="3" fill={W} />
        </>
      );
    case "kalukum":
      return (
        <>
          {[-84, -56, -28, 0, 28, 56, 84].map((a, i) => (
            <g key={a} transform={`translate(0 14) rotate(${a})`}>
              <path d="M-5 0L-12 -44A12 12 0 0 1 12 -44L5 0Z" fill={i % 2 ? R : M} />
              <circle cy="-43" r="5" fill={W} />
            </g>
          ))}
          <ellipse cy="20" rx="21" ry="24" fill={G} />
          <path d="M-7 14C-9 -6 -7 -20 0 -22C8 -20 9 -6 7 14Z" fill={R} />
          <path d="M-4 -10L4 -10L0 -1Z" fill={Y} />
          <circle cx="-3.5" cy="-14" r="1.8" fill={W} />
          <circle cx="3.5" cy="-14" r="1.8" fill={W} />
        </>
      );
    case "noodles":
      return (
        <>
          <g stroke={R} strokeWidth="5" fill="none">
            {[-24, -12, 0, 12, 24].map((x) => (
              <path key={x} d={`M${x} 6C${x - 10} -8 ${x + 10} -18 ${x} -32`} />
            ))}
          </g>
          <path d="M-46 4H46C44 28 26 40 0 40C-26 40 -44 28 -46 4Z" fill={G} />
          <path d="M-34 -46L24 -30M-36 -36L24 -24" stroke={M} strokeWidth="4.5" />
        </>
      );
    case "ginger":
      return <Cup c={G} />;
    case "chai":
      return <Cup c={R} />;
    case "meatcurry":
      return (
        <>
          <path d="M-44 0H44C44 28 26 44 0 44C-26 44 -44 28 -44 0Z" fill={G} />
          <rect x="-50" y="-8" width="100" height="11" fill={G} />
          <path d="M-32 -8C-26 -28 -10 -20 -6 -26C2 -38 14 -26 18 -22C28 -26 34 -16 34 -8Z" fill={Y} />
          <path d="M-32 20H32" stroke={Y} strokeWidth="4" strokeDasharray="7 6" />
        </>
      );
    case "thunapaha":
      return (
        <>
          <Chilli t="translate(-14 2) rotate(14)" />
          <Chilli t="translate(16 -2) rotate(-16) scale(.92)" />
        </>
      );
    case "salt":
      return (
        <g fill={G}>
          {[[-20, 26], [0, 26], [20, 26], [-10, 6], [10, 6], [0, -14]].map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${x} ${y - 13}l12 6v13l-12 7l-12 -7v-13Z`} stroke={W} strokeWidth="3" />
          ))}
        </g>
      );
    case "wicks":
      return (
        <>
          <path d="M0 -44C16 -24 16 -8 0 -4C-16 -8 -16 -24 0 -44Z" fill={R} />
          <path d="M0 -26C7 -17 6 -9 0 -7C-6 -9 -7 -17 0 -26Z" fill={W} />
          <path d="M-46 0C-20 10 20 10 46 0C40 24 22 34 0 34C-22 34 -40 24 -46 0Z" fill={M} />
          <path d="M-18 42H18L12 32H-12Z" fill={M} />
        </>
      );
    case "asamodagam":
      return (
        <>
          <path d="M0 50V6" stroke={G} strokeWidth="4" />
          {[-70, -42, -14, 14, 42, 70].map((a) => (
            <g key={a} transform={`translate(0 8) rotate(${a})`}>
              <path d="M0 0V-34" stroke={G} strokeWidth="3" />
              {[-9, 0, 9].map((x) => (
                <ellipse key={x} cx={x} cy={x ? -38 : -44} rx="3.6" ry="6" fill={M} />
              ))}
            </g>
          ))}
        </>
      );
    case "stringhopper":
      return (
        <g fill="none" stroke={G} strokeWidth="3">
          {turn(12).map((a) => (
            <ellipse key={a} rx="21" ry="17" cx="20" transform={`rotate(${a})`} />
          ))}
        </g>
      );
    case "peanuts":
      return (
        <>
          {["translate(-15 4) rotate(-20)", "translate(17 0) rotate(24)"].map((t) => (
            <g key={t} transform={t}>
              <path d="M0 -40C20 -40 20 -14 11 -4C22 10 20 40 0 40C-20 40 -22 10 -11 -4C-20 -14 -20 -40 0 -40Z" fill={M} stroke={W} strokeWidth="3" />
              <path d="M-7 -28V-16M5 -30V-18M-8 12V28M4 8V24" stroke={Y} strokeWidth="3" />
            </g>
          ))}
        </>
      );
  }
}