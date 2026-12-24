import type { ReactNode } from "react";

/** One mark per project. 100-unit square, flat shapes, two or three colours each. */
const DHA =
  "M77.8 31.4H69.3V78.0H58.9V62.9L61.0 65.1Q58.6 67.5 54.8 68.8Q51.0 70.2 45.7 70.2Q39.9 70.2 35.6 68.4Q31.4 66.7 29.1 63.5Q26.9 60.4 26.9 56.3Q26.9 53.2 28.4 50.5Q29.9 47.8 33.3 45.9Q33.5 45.7 33.8 45.4Q34.1 45.1 34.4 44.9Q36.6 43.8 39.1 43.4Q41.6 43.0 44.4 43.0Q45.7 43.0 47.1 43.1Q48.4 43.3 49.6 43.5L48.8 51.5Q48.0 51.3 47.2 51.3Q46.4 51.3 45.3 51.3Q42.6 51.3 40.8 51.9Q39.0 52.4 38.1 53.5Q37.2 54.7 37.2 56.4Q37.2 59.0 39.6 60.4Q42.0 61.7 45.9 61.7Q50.7 61.7 54.3 59.6Q58.0 57.5 60.2 54.0L58.9 59.7V31.4H53.8V22.9H77.8ZM34.8 49.6Q31.3 48.3 28.4 46.3Q25.5 44.2 23.9 41.4Q22.2 38.5 22.2 34.8Q22.2 28.8 26.0 25.4Q29.8 22.0 36.6 22.0Q41.2 22.0 44.1 23.4Q46.9 24.8 48.1 27.2Q49.4 29.5 49.4 32.5Q49.4 34.6 48.6 36.6Q47.9 38.6 46.2 40.3L38.7 37.2Q39.7 36.2 40.2 35.1Q40.6 34.1 40.6 33.1Q40.6 31.3 39.6 30.4Q38.7 29.5 36.8 29.5Q34.4 29.5 33.0 31.1Q31.6 32.6 31.6 35.3Q31.6 38.3 33.6 40.6Q35.6 42.9 39.5 44.2Z";

const INK = "#14171a";
const line = (c: string, w = 6) => ({
  fill: "none",
  stroke: c,
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const ICONS: Record<string, { bg: string; art: ReactNode }> = {
  // A fleet in agreement, one device pulling away on a tether.
  foa: {
    bg: "#1f4fd8",
    art: (
      <>
        <circle cx="43" cy="56" r="21" {...line("#fff", 5)} />
        <circle cx="43" cy="56" r="6.5" fill="#fff" />
        <path d="M59 41 70 30" {...line("#ffc531", 5)} />
        <circle cx="74.500" cy="25.500" r="8.500" fill="#ffc531" />
      </>
    ),
  },
  // A route crossing two cells.
  "uav-oran": {
    bg: "#0c6b58",
    art: (
      <>
        <path d="M36 29 52 38.200V56.800L36 66 20 56.800V38.200Z" fill="#2f8f79" />
        <path d="M68 38.200 84 47.400V66L68 75.200 52 66V47.400Z" fill="#8fe0c4" />
        <path d="M17 74C33 74 37 49 52 47S68 36 81 22" {...line("#fff", 5)} />
        <circle cx="52" cy="47" r="7" fill="#fff" />
      </>
    ),
  },
  // An order with the one value the reader found.
  "project-register": {
    bg: "#f0ede4",
    art: (
      <>
        <path d="M27 18H61L75 32V82H27Z" fill="#173f49" />
        <path d="M61 18 75 32H61Z" fill="#7fa3aa" />
        <path d="M37 43H57M37 71H65" {...line("#7fa3aa", 5)} />
        <rect x="34" y="51" width="34" height="12" rx="2" fill="#ffb21c" />
      </>
    ),
  },
  linden: {
    bg: "#5661d9",
    art: <path d="M20 44V56M32 34V66M44 22V78M56 38V62M68 28V72M80 44V56" {...line("#fff", 7)} />,
  },
  phonesense: {
    bg: "#a5e6c8",
    art: (
      <>
        <rect x="25" y="16" width="38" height="68" rx="8" fill={INK} />
        <path d="m44 31 4 8.300 9 1.200-6.600 6.300 1.700 9L44 51.400l-8.100 4.400 1.700-9L31 40.500l9-1.200Z" fill="#a5e6c8" />
        <circle cx="66" cy="65" r="11.500" fill="#a5e6c8" stroke={INK} strokeWidth="5.500" />
        <path d="m75 74 8 8" {...line(INK, 6.5)} />
      </>
    ),
  },
  dhvani: { bg: "#d8371f", art: <path d={DHA} fill="#fff" /> },
  // Two orders, one knot.
  orderknot: {
    bg: "#c9e2ff",
    art: (
      <>
        <rect x="17" y="34" width="42" height="32" rx="16" {...line("#0b57c2", 9)} />
        <rect x="41" y="34" width="42" height="32" rx="16" {...line("#2f8bff", 9)} />
        <path d="M59 50A16 16 0 0 1 43 66" {...line("#0b57c2", 9)} strokeLinecap="butt" />
      </>
    ),
  },
  graphite: {
    bg: "#26282b",
    art: (
      <>
        <path d="M27 70 45 32 73 46 58 74Z" {...line("#777c82", 4)} />
        <path d="M45 32 58 74" {...line("#f0584a", 5)} />
        <circle cx="27" cy="70" r="7" fill="#d5d8db" />
        <circle cx="73" cy="46" r="7" fill="#d5d8db" />
        <circle cx="45" cy="32" r="9" fill="#f0584a" />
        <circle cx="58" cy="74" r="9" fill="#f0584a" />
      </>
    ),
  },
  // An eye that is only half there.
  cyclops: {
    bg: "#13233f",
    art: (
      <>
        <path d="M14 50C24 33 36 26 50 26V74C36 74 24 67 14 50Z" fill="#fff" />
        <path d="M50 26C64 26 76 33 86 50 76 67 64 74 50 74" {...line("#5d7398", 4)} strokeDasharray="1 8.500" />
        <path d="M50 36A14 14 0 0 0 50 64Z" fill="#13233f" />
        <path d="M50 36A14 14 0 0 1 50 64Z" fill="#ff9d2e" />
      </>
    ),
  },
  alma: {
    bg: "#ff8458",
    art: (
      <>
        <path d="M18 78V63H36V48H54V33H72" {...line(INK, 7)} />
        <circle cx="78" cy="26" r="9" fill="#fff" />
      </>
    ),
  },
  "invoice-ai": {
    bg: "#d3ec6c",
    art: (
      <>
        <path d="M27 17H73V83L65.300 76 57.700 83 50 76 42.300 83 34.700 76 27 83Z" fill="#1d3b1f" />
        <path d="M37 31H63M37 43H54" {...line("#d3ec6c", 5)} />
        <path d="m40 59 7 7 13-14" {...line("#fff", 6)} />
      </>
    ),
  },
  "enterprise-rag": {
    bg: "#cfc4f7",
    art: (
      <>
        <path d="M50 50 84 66 50 82 16 66Z" fill="#8b77d9" />
        <path d="M50 34 84 50 50 66 16 50Z" fill="#5a45b0" />
        <path d="M50 18 84 34 50 50 16 34Z" fill="#241a57" />
        <circle cx="50" cy="34" r="5.500" fill="#cfc4f7" />
      </>
    ),
  },
  "shl-recommender": {
    bg: "#0795a8",
    art: (
      <>
        <path d="M27 20H73A9 9 0 0 1 82 29V58A9 9 0 0 1 73 67H48L33 81V67H27A9 9 0 0 1 18 58V29A9 9 0 0 1 27 20Z" fill="#fff" />
        <path d="M32 33H68" {...line("#0795a8", 6)} />
        <path d="M32 44H57M32 55H46" {...line("#8fd2da", 6)} />
      </>
    ),
  },
  "smart-grid": {
    bg: "#ffd028",
    art: (
      <>
        <path d="M36 82 46 20H54L64 82M28 36H72M24 52H76M41.500 52 62 72M58.500 52 38 72" {...line(INK, 5)} />
      </>
    ),
  },
  // Everyone holding what the next one needs.
  "deadlock-gnn": {
    bg: "#4a6488",
    art: (
      <>
        <path d="M36 29H60M71 40V60M64 71H40M29 60V40" {...line("#b9c9de", 5)} />
        <circle cx="29" cy="29" r="11" fill="#fff" />
        <circle cx="71" cy="71" r="11" fill="#fff" />
        <rect x="61" y="19" width="20" height="20" rx="3" fill="#ffb7a0" />
        <rect x="19" y="61" width="20" height="20" rx="3" fill="#ffb7a0" />
      </>
    ),
  },
  synapse: {
    bg: "#b92c76",
    art: (
      <>
        <path d="M50 50 27 27M50 50 77 34M50 50 71 77M50 50 24 64" {...line("#f3a9cc", 5)} />
        <circle cx="50" cy="50" r="14" fill="#fff" />
        <circle cx="27" cy="27" r="7" fill="#fff" />
        <circle cx="77" cy="34" r="9" fill="#fff" />
        <circle cx="71" cy="77" r="6" fill="#fff" />
        <circle cx="24" cy="64" r="8" fill="#fff" />
      </>
    ),
  },
  // The clause worth reading.
  "policy-analyzer": {
    bg: "#6f4a2c",
    art: (
      <>
        <path d="M22 26H78M22 38H78M22 74H60" {...line("#b08a68", 5)} />
        <rect x="16" y="47" width="68" height="18" rx="4" fill="#ffe9c9" />
        <path d="M25 56H63" {...line("#6f4a2c", 5)} />
      </>
    ),
  },
  "clothing-search": {
    bg: "#f7bccb",
    art: (
      <path
        d="M37 21C40 29 60 29 63 21L85 34 77 50 69 46V80H31V46L23 50 15 34Z"
        fill="#7a1735"
      />
    ),
  },
};

export default function Icon({ slug }: { slug: string }) {
  const icon = ICONS[slug];
  if (!icon) return null;
  return (
    <svg className="icon" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <rect width="100" height="100" rx="23" fill={icon.bg} />
      {icon.art}
    </svg>
  );
}
