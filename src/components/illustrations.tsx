/**
 * Ilustraciones vectoriales propias del producto (no son fotos de terceros).
 * Cuando tengas fotos o vídeos del proveedor con su permiso, puedes sustituirlas.
 */

const BIT_LENGTHS = [25, 50, 65, 70, 75, 90, 100, 120, 150];

export function BitsIllustration({ className = "", light = false }: { className?: string; light?: boolean }) {
  const height = 220;
  const gap = 34;
  const label = light ? "#e5e7eb" : "#6b7280";
  return (
    <svg
      viewBox={`0 0 ${BIT_LENGTHS.length * gap + 6} ${height + 24}`}
      className={className}
      role="img"
      aria-label="Nueve puntas PH2 de 25 a 150 milímetros"
    >
      {BIT_LENGTHS.map((len, i) => {
        const h = (len / 150) * height;
        const x = 8 + i * gap;
        const top = height + 4 - h;
        const hex = Math.min(30, h * 0.38);
        return (
          <g key={len}>
            <rect x={x} y={height + 4 - hex} width={18} height={hex} rx={2} fill="#d1d5db" />
            <rect x={x + 3} y={height + 4 - hex} width={4} height={hex} fill="#f9fafb" />
            <rect x={x + 4} y={top + 14} width={10} height={h - hex - 14} fill="#1f2937" />
            <rect x={x + 5} y={top + 14} width={3} height={h - hex - 14} fill="#4b5563" />
            <path d={`M${x + 2} ${top + 16} L${x + 9} ${top} L${x + 16} ${top + 16} Z`} fill="#e5e7eb" />
            <line x1={x + 9} y1={top + 2} x2={x + 9} y2={top + 15} stroke="#6b7280" strokeWidth={1.4} />
            <text x={x + 9} y={height + 20} textAnchor="middle" fontSize="9" fill={label} fontWeight="600">
              {len}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function AnchorIllustration({ className = "", caption = true }: { className?: string; caption?: boolean }) {
  return (
    <svg viewBox="0 0 260 200" className={className} role="img" aria-label="Taco de expansión 6×14 mm con su tornillo dentro del tablero">
      <rect x="10" y="60" width="240" height="90" rx="6" fill="#f1e7d6" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={18 + ((i * 37) % 228)} cy={68 + ((i * 23) % 74)} r={1.6} fill="#d6c3a3" />
      ))}
      <rect x="112" y="60" width="36" height="58" fill="#e2d2b6" />
      <rect x="114" y="62" width="32" height="52" rx="3" fill="#eab308" />
      <rect x="114" y="62" width="32" height="7" fill="#ca8a04" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={120 + i * 8} y="74" width="3" height="34" rx="1.5" fill="#a16207" />
      ))}
      <path d="M114 100 l-8 10 l8 2 z" fill="#ca8a04" />
      <path d="M146 100 l8 10 l-8 2 z" fill="#ca8a04" />
      <rect x="70" y="40" width="120" height="20" rx="4" fill="#94a3b8" />
      <rect x="70" y="40" width="120" height="5" rx="2" fill="#cbd5e1" />
      <rect x="122" y="26" width="16" height="10" rx="3" fill="#334155" />
      <line x1="126" y1="31" x2="134" y2="31" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="130" y1="27" x2="130" y2="35" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="127" y="36" width="6" height="70" fill="#475569" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1="125" y1={44 + i * 7} x2="135" y2={47 + i * 7} stroke="#1e293b" strokeWidth="1" />
      ))}
      {caption && (
        <text x="130" y="180" textAnchor="middle" fontSize="11" fill="#6b7280">
          El taco se abre dentro del tablero
        </text>
      )}
    </svg>
  );
}

/** Puerta de armario: descolgada (fixed=false) o bien ajustada (fixed=true). */
export function DoorIllustration({ fixed, className = "" }: { fixed: boolean; className?: string }) {
  const tilt = fixed ? 0 : 7;
  return (
    <svg viewBox="0 0 160 190" className={className} role="img" aria-label={fixed ? "Puerta de armario bien ajustada" : "Puerta de armario descolgada"}>
      <rect x="20" y="10" width="120" height="170" rx="4" fill="#e7dccb" stroke="#c8b89f" strokeWidth="2" />
      <rect x="30" y="20" width="100" height="150" fill="#d9ccb6" />
      <g transform={`rotate(${tilt} 32 22)`}>
        <rect x="32" y="22" width="96" height="146" rx="3" fill="#f8f4ec" stroke="#cbbda6" strokeWidth="2" />
        <rect x="108" y="80" width="6" height="30" rx="3" fill="#6b7280" />
        <rect x="34" y="40" width="10" height="16" rx="2" fill="#9ca3af" />
        <rect x="34" y="132" width="10" height="16" rx="2" fill="#9ca3af" />
      </g>
      {!fixed && (
        <g>
          <circle cx="39" cy="48" r="13" fill="none" stroke="#dc2626" strokeWidth="3" />
          <path d="M120 176 q12 -6 18 -18" stroke="#dc2626" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
      {fixed && <circle cx="39" cy="48" r="13" fill="none" stroke="#059669" strokeWidth="3" />}
    </svg>
  );
}

/** Detalle de la punta PH2 con dientes antideslizantes y tornillo. */
export function BitTipIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Detalle de la punta PH2 con dientes antideslizantes sujetando un tornillo">
      <rect x="10" y="62" width="120" height="36" rx="6" fill="#d1d5db" />
      <rect x="10" y="66" width="120" height="8" fill="#f3f4f6" />
      <path d="M130 62 L188 74 L188 86 L130 98 Z" fill="#1f2937" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={140 + i * 8} y1={68 + i * 1.6} x2={140 + i * 8} y2={92 - i * 1.6} stroke="#facc15" strokeWidth="2" />
      ))}
      <rect x="190" y="58" width="14" height="44" rx="4" fill="#9ca3af" />
      <rect x="204" y="72" width="28" height="16" fill="#6b7280" />
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={i} x1={208 + i * 6} y1="71" x2={211 + i * 6} y2="89" stroke="#374151" strokeWidth="1.4" />
      ))}
      <text x="160" y="128" textAnchor="middle" fontSize="12" fill="#facc15" fontWeight="700">
        Dientes antideslizantes
      </text>
      <text x="70" y="46" textAnchor="middle" fontSize="12" fill="#e5e7eb" fontWeight="700">
        Imán fuerte
      </text>
    </svg>
  );
}
