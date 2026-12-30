import type { ComponentType } from "react";
import type { SubjectSlug } from "@/lib/subjects";

/**
 * Hand-drawn line glyphs in the engraved, founding-document voice of the
 * parchment wallpapers: a single-weight stroke, round caps, no fills except
 * the seven-square seal. They take `currentColor`, so they sit naturally at
 * ink colour in day mode and paper colour at night.
 *
 * The heavyweight course symbols remain the PNG marks rendered by
 * `SubjectMark`; these glyphs are the lightweight inline counterparts for
 * buttons, dividers, empty states and ornamentation.
 */

export interface GlyphProps {
  size?: number;
  className?: string;
}

function glyphProps(size: number, className?: string) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    className,
  };
}

export function BookOpenGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M12 6c-1.8-1.4-4.2-2-8-2v14c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2V4c-3.8 0-6.2.6-8 2z" />
      <path d="M12 6v14" />
      <path d="M6.5 8.3c1.5.2 2.7.7 3.8 1.4M13.7 9.7c1.1-.7 2.3-1.2 3.8-1.4" />
    </svg>
  );
}

export function DocumentStackGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M8 3.5h7l4 4V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-15.5a1 1 0 0 1 1-1z" />
      <path d="M15 3.5v4h4" />
      <path d="M9.8 12h5.4M9.8 15.5h5.4" />
    </svg>
  );
}

export function RoseGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M12 3.5c2 1.3 3 3 3 4.8 0 2.1-1.3 3.7-3 3.7s-3-1.6-3-3.7c0-1.8 1-3.5 3-4.8z" />
      <path d="M12 6c1 .8 1.4 1.7 1.2 2.7-.2.9-1 1.3-1.9 1.1" />
      <path d="M12 12c-.2 3-1.2 5.8-3.2 8.5" />
      <path d="M10.4 15.8c-2 .2-3.6-.7-4.4-2.6 2-.2 3.6.7 4.4 2.6z" />
      <path d="M11.2 18.6c1.8-.3 3-.1 4 1-1.7.8-3.1.6-4-1z" />
    </svg>
  );
}

export function FlagGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M6 21.5v-18" />
      <path d="M6 4.8c2.4-1.1 4.8-1.1 7.2 0 1.4.7 2.9.9 4.8.4v6c-1.9.5-3.4.3-4.8-.4-2.4-1.1-4.8-1.1-7.2 0" />
      <path d="M6 4.8v5.4" />
    </svg>
  );
}

export function ColumnGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M3 9.5 12 4l9 5.5" />
      <path d="M4.5 9.5h15" />
      <path d="M6.5 12v6M10.2 12v6M13.8 12v6M17.5 12v6" />
      <path d="M5 18h14" />
      <path d="M4 20.5h16" />
    </svg>
  );
}

export function HelixGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M7 3c6 3 6 6 0 9s-6 6 0 9" />
      <path d="M17 3c-6 3-6 6 0 9s6 6 0 9" />
      <path d="M8.3 5.9h7.4M9.2 10.1h5.6M9.2 13.9h5.6M8.3 18.1h7.4" />
    </svg>
  );
}

export function TriangleGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M6.5 17.5h11L6.5 7.5v10z" />
      <path d="M6.5 14.5h3v3" />
    </svg>
  );
}

export function MagnifierGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.2 15.2 21 21" />
      <path d="M8 10.5h5M10.5 8v5" opacity="0.55" />
    </svg>
  );
}

export function GraphGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M4 3v17h17" />
      <path d="M7 15l4-5 3 2.5L20 6" />
      <path d="M16.8 6H20v3.2" />
    </svg>
  );
}

export function LeafGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M5 19C5 10.5 10 4.5 20 4c.5 10-5.5 15-15 15z" />
      <path d="M5 19c3-5 7-9 12-12" />
      <path d="M5 19c-.4 1-1 1.9-2 2.6" />
    </svg>
  );
}

export function QuillGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M20 3.5c-6.5.3-12.5 4.3-15 11L3.5 20 9 18.5c6.7-2.5 10.7-8.5 11-15z" />
      <path d="M5 19c3-6 7-10 12-12.5" />
      <path d="M9.5 14.5l4-1M12.5 10.5l4-1.2" opacity="0.55" />
    </svg>
  );
}

export function ScaleGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M12 20.5v-15" />
      <path d="M12 5.5H5m7 0h7" />
      <path d="M12 3v2.5" />
      <path d="M5 5.5 2.8 11h4.4L5 5.5zM19 5.5 16.8 11h4.4L19 5.5z" />
      <path d="M9.5 20.5h5" />
    </svg>
  );
}

export function MicroscopeGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M13.5 3 21 10.5l-3 3-7.5-7.5z" />
      <path d="M10.5 10.5c-.8 3.8.8 6.8 3.8 7.8" />
      <path d="M6.5 13.5h6.5" />
      <path d="M9.8 13.5c-.3 2.5.5 4.5 2.2 7" />
      <path d="M4.5 20.5H19" />
    </svg>
  );
}

export function SparkleGlyph({ size = 24, className }: GlyphProps) {
  return (
    <svg {...glyphProps(size, className)}>
      <path d="M12 3c.8 4.8 2.2 7.2 9 9-6.8 1.8-8.2 4.2-9 9-.8-4.8-2.2-7.2-9-9 6.8-1.8 8.2-4.2 9-9z" />
    </svg>
  );
}

/** The brand seal: seven filled squares in a diamond formation, rotated 45°. */
export function SealGlyph({ size = 24, className }: GlyphProps) {
  const centres: ReadonlyArray<readonly [number, number]> = [
    [8, 8],
    [12, 8],
    [16, 8],
    [12, 12],
    [8, 16],
    [12, 16],
    [16, 16],
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      focusable={false}
      className={className}
    >
      {centres.map(([cx, cy]) => (
        <rect
          key={`${cx}-${cy}`}
          x={cx - 1.55}
          y={cy - 1.55}
          width={3.1}
          height={3.1}
          transform={`rotate(45 ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}

/** Rule — seal — rule, the divider used under mastheads and section titles. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={["flex items-center gap-3", className].filter(Boolean).join(" ")}>
      <span className="h-px flex-1" style={{ background: "var(--rule-strong)" }} />
      <SealGlyph size={16} />
      <span className="h-px flex-1" style={{ background: "var(--rule-strong)" }} />
    </div>
  );
}

/** The inline glyph that stands for each course, keyed by subject slug. */
export const subjectGlyphs: Record<SubjectSlug, ComponentType<GlyphProps>> = {
  apush: FlagGlyph,
  "ap-lang": BookOpenGlyph,
  "ap-lit": RoseGlyph,
  "ap-seminar": DocumentStackGlyph,
  "ap-gov": ColumnGlyph,
  "ap-bio": HelixGlyph,
  "ap-calc": TriangleGlyph,
  "ap-research": MagnifierGlyph,
  "ap-macro": GraphGlyph,
  "ap-env": LeafGlyph,
};

/** Every glyph in the set, for showcases and empty states. */
export const allGlyphs: ReadonlyArray<{ label: string; Glyph: ComponentType<GlyphProps> }> = [
  { label: "Open book", Glyph: BookOpenGlyph },
  { label: "Documents", Glyph: DocumentStackGlyph },
  { label: "Rose", Glyph: RoseGlyph },
  { label: "Flag", Glyph: FlagGlyph },
  { label: "Capitol", Glyph: ColumnGlyph },
  { label: "Helix", Glyph: HelixGlyph },
  { label: "Triangle", Glyph: TriangleGlyph },
  { label: "Magnifier", Glyph: MagnifierGlyph },
  { label: "Rising graph", Glyph: GraphGlyph },
  { label: "Leaf", Glyph: LeafGlyph },
  { label: "Quill", Glyph: QuillGlyph },
  { label: "Scales", Glyph: ScaleGlyph },
  { label: "Microscope", Glyph: MicroscopeGlyph },
  { label: "Sparkle", Glyph: SparkleGlyph },
  { label: "Seal", Glyph: SealGlyph },
];
