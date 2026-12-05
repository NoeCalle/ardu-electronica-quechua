import type { Thumb } from "../lib/curriculum";

const INK = "#1f2b3d";
const line = { stroke: INK, strokeWidth: 1.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Leads({ x, y, count, gap, length }: { x: number; y: number; count: number; gap: number; length: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={`M${x + i * gap} ${y}v${length}`} {...line} strokeWidth={2.2} stroke="#8a8f99" />
      ))}
    </>
  );
}

const drawings: Record<Thumb, React.ReactNode> = {
  board: (
    <>
      <path d="M48 14 86 34 48 54 10 34Z" fill="#34507c" {...line} />
      <path d="M10 34v4l38 20v-4ZM86 34v4L48 58v-4Z" fill="#26395a" {...line} />
      <path d="M44 28 54 33 46 37 36 32Z" fill="#d4d7dc" {...line} />
      <path d="M58 24l14 7-3 1.5-14-7ZM62 22l14 7-3 1.5-14-7Z" fill="#3f7f60" {...line} />
      <path d="M22 30l8-4 6 3-8 4Z" fill="#bfc3ca" {...line} />
    </>
  ),
  energy: (
    <>
      <rect x="18" y="26" width="30" height="24" rx="4" fill="#efe7d6" {...line} />
      <path d="M26 26v-9M40 26v-9" {...line} strokeWidth={3} />
      <path d="M48 38h10c6 0 8-6 14-6" fill="none" {...line} strokeWidth={2.4} />
      <path d="M70 14 60 36h8l-3 18 12-24h-8Z" fill="#f2a541" {...line} />
    </>
  ),
  ohm: (
    <>
      <path d="M8 36h18M70 36h18" {...line} stroke="#8a8f99" strokeWidth={2.4} />
      <rect x="24" y="27" width="48" height="18" rx="9" fill="#e9d3a8" {...line} />
      <path d="M34 27v18M42 27v18M50 27v18" stroke="#c4452f" strokeWidth={3.5} />
      <path d="M42 27v18" stroke="#6b3fa0" strokeWidth={3.5} />
      <path d="M62 27v18" stroke="#c9a227" strokeWidth={3.5} />
      <rect x="24" y="27" width="48" height="18" rx="9" fill="none" {...line} />
    </>
  ),
  series: (
    <>
      <path d="M10 52h76M10 52V24h76v28" fill="none" {...line} stroke="#8a8f99" strokeWidth={2.2} />
      {[34, 62].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="24" r="9" fill="#f6dc8a" {...line} />
          <path d={`M${cx - 3} 25l3-4 3 4`} fill="none" {...line} />
        </g>
      ))}
      <rect x="40" y="46" width="16" height="12" rx="2" fill="#1f2b3d" />
    </>
  ),
  heat: (
    <path
      d="M48 62c-11 0-18-7-18-17 0-9 7-13 9-23 4 4 5 8 5 12 2-3 4-9 3-15 9 6 19 15 19 26 0 10-7 17-18 17Z"
      fill="#e5713a"
      {...line}
    />
  ),
  resistor: (
    <g transform="rotate(-20 48 36)">
      <path d="M6 36h20M70 36h20" {...line} stroke="#8a8f99" strokeWidth={2.4} />
      <rect x="24" y="27" width="48" height="18" rx="9" fill="#9cc3d9" {...line} />
      <path d="M34 27v18" stroke="#8b5a2b" strokeWidth={3.5} />
      <path d="M42 27v18" stroke="#1f2b3d" strokeWidth={3.5} />
      <path d="M50 27v18" stroke="#e5713a" strokeWidth={3.5} />
      <path d="M62 27v18" stroke="#c9a227" strokeWidth={3.5} />
      <rect x="24" y="27" width="48" height="18" rx="9" fill="none" {...line} />
    </g>
  ),
  capacitor: (
    <>
      <Leads x={42} y={54} count={2} gap={12} length={12} />
      <rect x="34" y="12" width="28" height="42" rx="5" fill="#3b6ea8" {...line} />
      <path d="M56 14v38" stroke="#c9d6e6" strokeWidth={4} />
      <ellipse cx="48" cy="13" rx="14" ry="3" fill="#9aa3ad" {...line} />
    </>
  ),
  led: (
    <>
      <Leads x={42} y={46} count={2} gap={12} length={20} />
      <path d="M36 46V26a12 12 0 0 1 24 0v20Z" fill="#d1495b" {...line} />
      <rect x="33" y="44" width="30" height="5" rx="1.5" fill="#b33a4a" {...line} />
    </>
  ),
  transistor: (
    <>
      <Leads x={38} y={48} count={3} gap={10} length={18} />
      <path d="M32 48V24a16 12 0 0 1 32 0v24Z" fill="#2b3445" {...line} />
      <path d="M32 48h32" {...line} />
    </>
  ),
  signal: (
    <>
      <rect x="10" y="12" width="76" height="48" rx="6" fill="#1f2b3d" {...line} />
      <path d="M18 46h10V24h14v22h14V24h14v22h8" fill="none" stroke="#5fd3c2" strokeWidth={2.6} strokeLinejoin="round" />
    </>
  ),
  gate: (
    <>
      <path d="M10 28h20M10 44h20M66 36h20" {...line} stroke="#8a8f99" strokeWidth={2.4} />
      <path d="M30 18h18a18 18 0 0 1 0 36H30Z" fill="#efe7d6" {...line} />
    </>
  ),
  mcu: (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${24 + i * 10} 18v-6M${24 + i * 10} 54v6`} {...line} stroke="#8a8f99" strokeWidth={2.4} />
      ))}
      <rect x="18" y="18" width="60" height="36" rx="3" fill="#2b3445" {...line} />
      <circle cx="26" cy="26" r="2.5" fill="#56627a" />
    </>
  ),
  arduino: (
    <>
      <path d="M48 12 88 32 48 52 8 32Z" fill="#2c6e9e" {...line} />
      <path d="M8 32v4l40 20v-4ZM88 32v4L48 56v-4Z" fill="#1f5378" {...line} />
      <path d="M20 30l8-4 7 3.5-8 4Z" fill="#d4d7dc" {...line} />
      <path d="M46 34l16-8 6 3-16 8Z" fill="#1f2b3d" {...line} />
      <path d="M52 18l22 11" stroke="#1f2b3d" strokeWidth={3} />
    </>
  ),
  blink: (
    <>
      <Leads x={42} y={48} count={2} gap={12} length={18} />
      <path d="M36 48V30a12 12 0 0 1 24 0v18Z" fill="#f2c14e" {...line} />
      <path d="M48 8v6M24 18l4 4M72 18l-4 4M18 34h6M78 34h-6" stroke="#e5713a" strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),
  button: (
    <>
      <path d="M22 40 48 28l26 12-26 13Z" fill="#2b3445" {...line} />
      <path d="M22 40v6l26 13v-6ZM74 40v6L48 59v-6Z" fill="#1c2331" {...line} />
      <ellipse cx="48" cy="36" rx="13" ry="7" fill="#d1495b" {...line} />
      <path d="M35 36v-6a13 7 0 0 1 26 0v6" fill="#e0606f" {...line} />
      <ellipse cx="48" cy="30" rx="13" ry="7" fill="#e86a78" {...line} />
    </>
  ),
  sensor: (
    <>
      <Leads x={38} y={50} count={3} gap={10} length={14} />
      <rect x="28" y="30" width="40" height="20" rx="3" fill="#3b6ea8" {...line} />
      <rect x="40" y="12" width="16" height="20" rx="3" fill="#2b3445" {...line} />
      <path d="M48 14v8" stroke="#efe7d6" strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),
  pwm: (
    <>
      <rect x="10" y="12" width="76" height="48" rx="6" fill="#1f2b3d" {...line} />
      <path d="M18 46V26h6v20h14V26h12v20h8V26h18v20h4" fill="none" stroke="#f2a541" strokeWidth={2.6} strokeLinejoin="round" />
    </>
  ),
  traffic: (
    <>
      <path d="M48 58v10" {...line} strokeWidth={4} />
      <rect x="36" y="6" width="24" height="54" rx="7" fill="#2b3445" {...line} />
      <circle cx="48" cy="17" r="6" fill="#d1495b" {...line} />
      <circle cx="48" cy="33" r="6" fill="#f2c14e" {...line} />
      <circle cx="48" cy="49" r="6" fill="#3d9950" {...line} />
    </>
  ),
};

export default function LessonThumb({ thumb, image }: { thumb: Thumb; image?: string }) {
  // Las lecciones con modelo en la biblioteca usan su miniatura 3D; el dibujo queda de respaldo.
  // eslint-disable-next-line @next/next/no-img-element
  if (image) return <img src={image} alt="" width={96} height={72} loading="lazy" className="ap-thumb ap-thumb-3d" />;
  return (
    <svg viewBox="0 0 96 72" width="96" height="72" aria-hidden className="ap-thumb">
      {drawings[thumb]}
    </svg>
  );
}
