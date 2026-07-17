/**
 * Islamic ornamental SVG patterns and decorative elements.
 * Gold-themed, batik-inspired, prominent motifs.
 */

/** Geometric star octagon — classic Islamic motif, gold color */
export function StarOctagon({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="50,2 61,28 90,10 72,39 98,50 72,61 90,90 61,72 50,98 39,72 10,90 28,61 2,50 28,39 10,10 39,28"
        fill="var(--gold)"
        opacity="0.35"
      />
      <polygon
        points="50,15 58,35 80,20 65,42 85,50 65,58 80,80 58,65 50,85 42,65 20,80 35,58 15,50 35,42 20,20 42,35"
        fill="var(--gold)"
        opacity="0.2"
      />
      <circle cx="50" cy="50" r="8" fill="var(--gold)" opacity="0.25" />
    </svg>
  );
}

/** Decorative horizontal divider with diamond center — gold */
export function IslamicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-gold/40 to-gold/50" />
      <svg width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
        <rect x="6" y="0" width="6" height="6" transform="rotate(45 6 6)" fill="var(--gold)" opacity="0.6" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
        <rect x="8" y="0" width="8" height="8" transform="rotate(45 8 8)" fill="var(--gold)" opacity="0.7" />
      </svg>
      <svg width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
        <rect x="6" y="0" width="6" height="6" transform="rotate(45 6 6)" fill="var(--gold)" opacity="0.6" />
      </svg>
      <div className="h-[2px] flex-1 bg-gradient-to-r from-gold/50 via-gold/40 to-transparent" />
    </div>
  );
}

/** Triple dot ornament — gold */
export function TripleDot({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-gold/40" />
      <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
      <span className="h-1.5 w-1.5 rounded-full bg-gold/40" />
    </div>
  );
}

/** Geometric repeating pattern — batik-style, gold, more prominent */
export function GeometricPatternBg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="islamic-geo" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          {/* Batik-style interlocking star */}
          <path
            d="M25,3 L29,12 L38,7 L34,16 L43,20 L34,24 L38,33 L29,28 L25,37 L21,28 L12,33 L16,24 L7,20 L16,16 L12,7 L21,12 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.8"
            opacity="0.18"
          />
          {/* Center dot */}
          <circle cx="25" cy="20" r="2" fill="var(--gold)" opacity="0.15" />
          {/* Corner flowers */}
          <circle cx="0" cy="0" r="3" fill="var(--gold)" opacity="0.10" />
          <circle cx="50" cy="0" r="3" fill="var(--gold)" opacity="0.10" />
          <circle cx="0" cy="50" r="3" fill="var(--gold)" opacity="0.10" />
          <circle cx="50" cy="50" r="3" fill="var(--gold)" opacity="0.10" />
          {/* Connecting lines — batik style */}
          <path d="M0,0 L12,7" stroke="var(--gold)" strokeWidth="0.5" opacity="0.10" />
          <path d="M50,0 L38,7" stroke="var(--gold)" strokeWidth="0.5" opacity="0.10" />
          <path d="M0,50 L12,33" stroke="var(--gold)" strokeWidth="0.5" opacity="0.10" />
          <path d="M50,50 L38,33" stroke="var(--gold)" strokeWidth="0.5" opacity="0.10" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#islamic-geo)" />
    </svg>
  );
}

/** Arabesque corner ornament — gold, thicker strokes */
export function ArabesqueCorner({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      className={`${className} ${flip ? "scale-x-[-1]" : ""}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main arch curves */}
      <path
        d="M0,0 Q25,0 40,15 Q55,30 55,55"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="2"
        opacity="0.30"
      />
      <path
        d="M0,0 Q30,0 45,12 Q60,25 60,50"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.5"
        opacity="0.20"
      />
      {/* Inner scrollwork */}
      <path
        d="M5,0 Q20,5 28,18 Q36,30 36,48"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.2"
        opacity="0.22"
      />
      <path
        d="M0,5 Q12,8 20,20 Q28,32 28,48"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1"
        opacity="0.18"
      />
      {/* Leaf/petal details */}
      <path
        d="M15,5 Q20,10 18,18 Q16,10 15,5"
        fill="var(--gold)"
        opacity="0.20"
      />
      <path
        d="M8,12 Q14,16 12,24 Q10,16 8,12"
        fill="var(--gold)"
        opacity="0.18"
      />
      {/* Ornamental dots */}
      <circle cx="35" cy="12" r="2.5" fill="var(--gold)" opacity="0.25" />
      <circle cx="48" cy="18" r="2" fill="var(--gold)" opacity="0.20" />
      <circle cx="12" cy="30" r="2" fill="var(--gold)" opacity="0.20" />
      <circle cx="22" cy="8" r="1.5" fill="var(--gold)" opacity="0.22" />
    </svg>
  );
}

/** Full-width batik border strip */
export function BatikBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`w-full h-6 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="batik-border" x="0" y="0" width="48" height="24" patternUnits="userSpaceOnUse">
          {/* Repeating batik motif */}
          <path
            d="M24,2 L28,8 L34,5 L31,11 L37,14 L31,17 L34,23 L28,20 L24,26 L20,20 L14,23 L17,17 L11,14 L17,11 L14,5 L20,8 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1"
            opacity="0.30"
          />
          <circle cx="24" cy="14" r="2.5" fill="var(--gold)" opacity="0.25" />
          {/* Connecting arcs */}
          <path d="M0,12 Q6,8 11,14" fill="none" stroke="var(--gold)" strokeWidth="0.8" opacity="0.18" />
          <path d="M37,14 Q42,8 48,12" fill="none" stroke="var(--gold)" strokeWidth="0.8" opacity="0.18" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#batik-border)" />
    </svg>
  );
}
