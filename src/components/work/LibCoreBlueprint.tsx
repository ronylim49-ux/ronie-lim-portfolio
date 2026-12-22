const modules = [
  { id: "M1", title: "Catalogue", sub: "books, copies, authors", x: 36, y: 84 },
  { id: "M2", title: "Members", sub: "students & faculty", x: 36, y: 304 },
  { id: "M3", title: "Circulation", sub: "borrow · return · renew", x: 568, y: 84 },
  { id: "M4", title: "Fines", sub: "late fees & payments", x: 568, y: 304 },
  { id: "M5", title: "Reservations", sub: "holds queue per title", x: 302, y: 356 },
];

const MONO = "'Geist Mono Variable', ui-monospace, monospace";
const SANS = "'Geist Variable', system-ui, sans-serif";

/**
 * Hand-drawn SVG architecture map for TFVC LibCore (no screenshot exists —
 * the system is still in development, so the blueprint is the visual).
 */
export function LibCoreBlueprint() {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label="System map for TFVC LibCore: Catalogue, Members, Circulation, Fines and Reservations modules connected to a central SQL Server database."
      className="block h-full w-full"
    >
      <title>TFVC LibCore system map</title>
      <defs>
        <linearGradient id="libcore-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#19221b" />
          <stop offset="100%" stopColor="#10160f" />
        </linearGradient>
        <pattern id="libcore-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#f3efe6" strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Surface */}
      <rect width="800" height="500" fill="url(#libcore-bg)" />
      <rect width="800" height="500" fill="url(#libcore-grid)" />
      <rect x="20" y="20" width="760" height="460" fill="none" stroke="#f3efe6" strokeOpacity="0.13" />

      {/* Header */}
      <text x="38" y="48" fontFamily={MONO} fontSize="10.5" letterSpacing="1.4" fill="#f3efe6" fillOpacity="0.55">
        FIG. 05 — SYSTEM MAP
      </text>
      <text x="762" y="48" textAnchor="end" fontFamily={MONO} fontSize="10.5" letterSpacing="1.4" fill="#f3efe6" fillOpacity="0.55">
        TFVC LIBCORE / 2026
      </text>
      <line x1="38" y1="62" x2="762" y2="62" stroke="#f3efe6" strokeOpacity="0.12" />

      {/* Connectors (drawn first so modules and database sit on top) */}
      <g fill="none" stroke="#f3efe6" strokeOpacity="0.3" strokeWidth="1.25">
        <path d="M232 122 H266 V176 H300" />
        <path d="M568 122 H534 V176 H500" />
        <path d="M232 342 H266 V212 H300" />
        <path d="M568 342 H534 V212 H500" />
        <path d="M400 356 V260" strokeDasharray="3 5" />
      </g>
      <g fill="#8fb99a">
        <circle cx="300" cy="176" r="3" />
        <circle cx="500" cy="176" r="3" />
        <circle cx="300" cy="212" r="3" />
        <circle cx="500" cy="212" r="3" />
        <circle cx="400" cy="260" r="3" />
      </g>

      {/* Central database cylinder */}
      <path
        d="M300 136 V242 A100 18 0 0 0 500 242 V136"
        fill="#1c251e"
        stroke="#8fb99a"
        strokeWidth="1.4"
      />
      <path
        d="M300 226 A100 18 0 0 0 500 226"
        fill="none"
        stroke="#8fb99a"
        strokeOpacity="0.28"
      />
      <ellipse cx="400" cy="136" rx="100" ry="18" fill="#232f25" stroke="#8fb99a" strokeWidth="1.4" />
      <text x="400" y="171" textAnchor="middle" fontFamily={SANS} fontSize="17" fontWeight="600" letterSpacing="0.4" fill="#f3efe6">
        SQL Server
      </text>
      <text x="400" y="190" textAnchor="middle" fontFamily={MONO} fontSize="9.5" letterSpacing="0.5" fill="#f3efe6" fillOpacity="0.58">
        BOOKS · COPIES · MEMBERS
      </text>
      <text x="400" y="205" textAnchor="middle" fontFamily={MONO} fontSize="9.5" letterSpacing="0.5" fill="#f3efe6" fillOpacity="0.58">
        LOANS · FINES · RESERVATIONS
      </text>

      {/* Module cards */}
      {modules.map((module) => {
        const height = module.id === "M5" ? 72 : 76;
        return (
          <g key={module.id}>
            <rect
              x={module.x}
              y={module.y}
              width="196"
              height={height}
              rx="4"
              fill="#1a211b"
              stroke="#f3efe6"
              strokeOpacity="0.22"
            />
            <text
              x={module.x + 16}
              y={module.y + 25}
              fontFamily={MONO}
              fontSize="10"
              letterSpacing="1.3"
              fill="#8fb99a"
            >
              {module.id}
            </text>
            <text
              x={module.x + 16}
              y={module.y + 46}
              fontFamily={SANS}
              fontSize="17"
              fontWeight="600"
              fill="#f3efe6"
            >
              {module.title}
            </text>
            <text
              x={module.x + 16}
              y={module.y + (module.id === "M5" ? 63 : 64)}
              fontFamily={MONO}
              fontSize="10.5"
              fill="#f3efe6"
              fillOpacity="0.5"
            >
              {module.sub}
            </text>
          </g>
        );
      })}

      {/* Footer */}
      <line x1="38" y1="448" x2="762" y2="448" stroke="#f3efe6" strokeOpacity="0.12" />
      <text x="38" y="470" fontFamily={MONO} fontSize="10" letterSpacing="1.2" fill="#f3efe6" fillOpacity="0.45">
        VB.NET · WINDOWS FORMS · SQL SERVER
      </text>
      <circle cx="642" cy="466.5" r="3" fill="#8fb99a" />
      <text x="762" y="470" textAnchor="end" fontFamily={MONO} fontSize="10" letterSpacing="1.2" fill="#8fb99a">
        IN DEVELOPMENT
      </text>
    </svg>
  );
}
