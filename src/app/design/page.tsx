import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, SectionHead } from "@/components/Furniture";
import { SubjectMark } from "@/components/SubjectMark";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { SearchInput } from "@/components/ui/SearchInput";
import { OrnamentDivider, allGlyphs, subjectGlyphs } from "@/components/ui/Glyphs";
import { subjects, subjectVars } from "@/lib/subjects";
import { site, absoluteUrl, socialImages } from "@/lib/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Wallpapers, glyphs & the design kit",
  description:
    "Download the founding-parchment wallpapers, browse the engraved glyph and symbol set, the ten subject colours, and the live interface components behind AP Study Hub.",
  alternates: { canonical: "/design" },
  openGraph: {
    images: socialImages,
    title: "Wallpapers & design kit · AP Study Hub",
    description:
      "A letterpress-parchment wallpaper set, hand-drawn glyphs, ten subject symbols and colours, and the building blocks of the site — shown live.",
    url: absoluteUrl("/design"),
  },
  twitter: { card: "summary_large_image", images: socialImages },
};

/**
 * The design kit.
 *
 * Everything visual on the site in one place: the downloadable parchment
 * wallpapers (also offered in Settings), the engraved glyph set, the ten
 * course symbols and their bookbinding-cloth colours, and the live interface
 * components — rendered here exactly as they render everywhere else, so what
 * a reader sees is what a component does.
 */

const WALLPAPER_SET = [
  {
    src: "/wallpapers/ap-study-hub-wallpaper-light.jpg",
    title: "Founding Parchment — Day",
    meta: "2560 × 1403 · desktop wallpaper",
    note: "Letterpress masthead, guilloche frame, the ten subjects as a constellation rising from an open book, sealed in brick red.",
    tall: false,
  },
  {
    src: "/wallpapers/ap-study-hub-wallpaper-dark.jpg",
    title: "Founding Parchment — Night",
    meta: "2560 × 1403 · desktop wallpaper",
    note: "The same sheet after dark: white-line engraving on charcoal parchment, spot colours muted and glowing.",
    tall: false,
  },
  {
    src: "/wallpapers/ap-study-hub-wallpaper-mobile.jpg",
    title: "Founding Parchment — Phone",
    meta: "1440 × 2560 · phone wallpaper",
    note: "Portrait crop with calm space at the top for the clock and lock-screen notifications.",
    tall: true,
  },
] as const;

export default function DesignPage() {
  const trail = [
    { name: "Home", href: "/" },
    { name: "Design kit", href: "/design" },
  ];

  return (
    <>
      <JsonLd schema={breadcrumbSchema(trail)} />

      <div className="wrap py-10 md:py-14">
        <GlassCard padding="lg">
          <div className="max-w-[68ch]">
            <Breadcrumbs trail={trail} />
            <p className="label mb-3">Wallpapers · glyphs · symbols · components</p>
            <h1
              className="text-[clamp(1.9rem,1.5rem+1.8vw,2.9rem)] font-semibold"
              style={{ letterSpacing: "-0.028em" }}
            >
              The design kit, shown live.
            </h1>
            <p className="lede mt-5">
              One paper-and-ink system: a letterpress parchment wallpaper, an engraved glyph
              set, ten course symbols in bookbinding colours, and the small interface
              components everything else is built from. Nothing here is a screenshot — every
              piece below is the real thing, running.
            </p>
            <OrnamentDivider className="mt-8 max-w-sm" />
          </div>

          <section className="mt-16" aria-labelledby="wallpapers-heading">
            <SectionHead folio="01" title="Wallpapers — Founding Parchment" id="wallpapers-heading">
              A founding-document poster for the lock screen and the desktop: masthead
              lettering, a guilloche frame, the ten subjects as an engraved constellation,
              and the seven-square seal in brick-red wax. Download them here, set them as
              the site&apos;s own background in{" "}
              <Link href="/settings" className="link-underlined">
                Settings
              </Link>
              , or keep them for your devices.
            </SectionHead>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WALLPAPER_SET.map((wallpaper) => (
                <GlassCard key={wallpaper.src} padding="none" className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local wallpaper files, plain img keeps the card light */}
                  <img
                    src={wallpaper.src}
                    alt={`${wallpaper.title} wallpaper preview`}
                    loading="lazy"
                    decoding="async"
                    className={wallpaper.tall ? "aspect-[9/16] w-full object-cover object-top" : "aspect-[16/10] w-full object-cover"}
                  />
                  <div className="p-5">
                    <h3 className="text-[1.05rem] font-semibold">{wallpaper.title}</h3>
                    <p className="label mt-1">{wallpaper.meta}</p>
                    <p className="mt-3 text-[0.9rem] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                      {wallpaper.note}
                    </p>
                    <div className="mt-4">
                      <DownloadButton href={wallpaper.src} download>
                        Download
                      </DownloadButton>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>

          <section className="mt-20" aria-labelledby="glyphs-heading">
            <SectionHead folio="02" title="Glyphs — the engraved line set" id="glyphs-heading">
              Fifteen hand-drawn line glyphs in a single-weight stroke, drawn to sit
              comfortably beside the wallpaper&apos;s vignettes. They inherit the current
              text colour, so they read as ink by day and as chalk by night.
            </SectionHead>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {allGlyphs.map(({ label, Glyph }) => (
                <div key={label} className="sunk flex flex-col items-center gap-2 px-3 py-4 text-center">
                  <Glyph size={30} />
                  <span className="label">{label}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[0.9rem] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              Each course also has a lightweight inline glyph for buttons and lists — flag,
              book, rose, documents, capitol, helix, triangle, magnifier, graph and leaf —
              drawn from the same set above.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {subjects.map((subject) => {
                const Glyph = subjectGlyphs[subject.slug];
                return (
                  <span key={subject.slug} className="tag" title={subject.symbolLabel}>
                    <Glyph size={15} />
                    {subject.familiar}
                  </span>
                );
              })}
            </div>
          </section>

          <section className="mt-20" aria-labelledby="symbols-heading">
            <SectionHead folio="03" title="Symbols & colours — ten courses" id="symbols-heading">
              The full course marks, as they appear in the header, the course cards and the
              study desk — ink on day paper, white on night glass — each with its
              bookbinding-cloth colour from the subject registry.
            </SectionHead>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {subjects.map((subject) => (
                <div
                  key={subject.slug}
                  className="sunk subject-scope flex flex-col items-center gap-2 px-3 py-4 text-center"
                  style={subjectVars(subject)}
                >
                  <SubjectMark subject={subject.slug} size={40} />
                  <span className="text-[0.85rem] font-semibold">{subject.familiar}</span>
                  <span className="label">{subject.code}</span>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-3 w-10 border"
                    style={{
                      borderColor: "var(--rule-strong)",
                      background: `linear-gradient(135deg, ${subject.ink} 50%, ${subject.lit} 50%)`,
                    }}
                  />
                  <span className="text-[0.65rem] tabular-nums" style={{ fontFamily: "var(--font-mono)", color: "var(--ink-faint)" }}>
                    {subject.ink} / {subject.lit}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20" aria-labelledby="components-heading">
            <SectionHead folio="04" title="Components — the live kit" id="components-heading">
              The working parts of the interface: frosted-glass panels, embossed buttons, a
              floating-label search field, tags and inputs — exactly as they behave across
              the site, including at night.
            </SectionHead>

            <GlassCard padding="lg">
              <p className="label">Glass card · heading · lede</p>
              <h3 className="mt-2 text-[1.4rem] font-semibold" style={{ letterSpacing: "-0.02em" }}>
                A panel, some copy, and the controls inside it.
              </h3>
              <p className="lede mt-2 max-w-[62ch]">
                Panels are frosted glass over the wallpaper, with a contrast floor so text
                never thins past readable — the ladder in Settings can thicken them from
                here to solid paper.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <SearchInput label="Search the courses" />
                <input className="field" type="text" placeholder="A plain field, for forms" aria-label="Example text field" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GlassButton>Primary button</GlassButton>
                <GlassButton className="btn-solid">Solid</GlassButton>
                <GlassButton className="btn-quiet">Quiet</GlassButton>
                <GlassButton size="sm">Small</GlassButton>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="tag">Recall due</span>
                <span className="tag-subject">Unit 3 · Periods</span>
                <span className="tag">Timed paper</span>
                <Link href="/study" className="link-draw text-[0.9rem]">
                  A drawn-underline link
                </Link>
              </div>

              <OrnamentDivider className="mt-7" />
              <p className="label mt-4 text-center">Divider with the seven-square seal</p>
            </GlassCard>
          </section>

          <section className="mt-20" aria-labelledby="canva-heading">
            <SectionHead folio="05" title="In Canva" id="canva-heading">
              The wallpaper set also lives in Canva as finished designs, so it can be
              re-cut, re-captioned or stretched to a new screen size there. They are filed
              together under <em>AP Study Hub — Wallpapers &amp; Design Kit</em>: the day
              poster, the night poster, and the phone crop.
            </SectionHead>
            <div className="prose max-w-[68ch]">
              <ul>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/design/DAHfK8VcdX0/view">
                    Founding Parchment — Day, in Canva
                  </a>
                </li>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/design/DAHfK4gRCmk/view">
                    Founding Parchment — Night, in Canva
                  </a>
                </li>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/design/DAHfK9FqU1s/view">
                    Founding Parchment — Phone, in Canva
                  </a>
                </li>
              </ul>
              <p>
                Canva&apos;s template gallery itself isn&apos;t reachable through its
                connection here — the API can create canvases, import finished artwork,
                export and organise, but it cannot browse or apply gallery templates. So
                the posters were art-directed to the standard of those templates and
                imported into Canva as editable designs instead. Open the day, night and
                phone designs from the folder above, swap any element, and export at
                whatever resolution a screen needs.
              </p>
              <p>
                The glyphs, symbols and colours on this page are the site&apos;s own: the
                seven-square seal, the ten course marks from {site.name}&apos;s subject
                registry, and the hand-drawn line set in{" "}
                <code>src/components/ui/Glyphs.tsx</code>. They are free to reuse with the
                project.
              </p>
            </div>
          </section>

          <section className="mt-20" aria-labelledby="playbook-heading">
            <SectionHead folio="06" title="Rebuild it in Canva — the human playbook" id="playbook-heading">
              The posters above were art-directed with AI under a designer&apos;s brief. To
              rebuild them from Canva&apos;s own templates and elements instead — the way a
              graphic designer would — start in these two galleries and work in the
              professional order: fonts first, then palette, then elements, then text.
            </SectionHead>

            <div className="prose max-w-[68ch]">
              <ul>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/posters/templates/vintage/">
                    Canva — vintage poster templates
                  </a>{" "}
                  (closest starting points: <em>Beige Vintage Ornamental Announcement Poster</em>,{" "}
                  <em>Cream Vintage Page Border Poster</em>, <em>Gold and Brown Traditional Museum
                  of History Poster</em>, <em>Beige Vintage Newspaper Poster</em>)
                </li>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/certificates/templates/diploma/">
                    Canva — diploma certificate templates
                  </a>{" "}
                  (closest starting points: <em>Beige and Brown Vintage Certificate of
                  Appreciation</em>, <em>Beige and Brown Bordered Appreciation Certificate</em>,{" "}
                  <em>Training Completion Certificate in Cream in Refined Traditional Style</em>)
                </li>
              </ul>
              <p>
                In the Elements panel, search: <em>engraved border frame</em>,{" "}
                <em>certificate border ornament</em>, <em>wax seal stamp</em>,{" "}
                <em>seal laurel wreath emblem</em>, <em>parchment paper texture</em>,{" "}
                <em>engraved rose</em>, <em>capitol building vintage illustration</em>,{" "}
                <em>open book engraving</em>, <em>quill inkpot vintage</em>,{" "}
                <em>DNA helix line drawing</em>. Pull every illustration from one
                artist/collection where you can — one visual hand is the difference between
                &ldquo;designed&rdquo; and &ldquo;assembled&rdquo;. For type, search Canva Fonts
                for <strong>Cinzel</strong> (the Roman-capital masthead),{" "}
                <strong>Cormorant Garamond</strong> or <strong>EB Garamond</strong> (serif),
                and <strong>Space Mono</strong> (the tracked-out subtitle).
              </p>
              <p>
                The full research behind this page — composition and hierarchy, the guilloche
                anatomy of currency engraving, the colour and type systems, an audit of the
                v1 posters, and how to brief an AI generator like an art director so its
                output obeys the same rules — is written up in the project&apos;s{" "}
                <a
                  className="link-underlined"
                  href="https://github.com/Nikoxkx/Ap-Study-Hub/blob/arena/87ee17c9-ap-study-hub/docs/DESIGN-GUIDE.md"
                >
                  design guide
                </a>
                . The short version: one focal point, three hierarchy levels, one saturated
                accent, generous empty parchment, and exact hex codes instead of eyeballed
                colours.
              </p>
              <p>
                Three template canvases at the exact wallpaper sizes — day and night at
                1920×1080, phone at 1170×2532 — are waiting in the Canva folder, ready to
                receive a gallery template&apos;s frame, your palette and the glyphs below:
              </p>
              <ul>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/design/DAHfK8e9yfE/view">
                    Wallpaper template — Day (1920×1080)
                  </a>
                </li>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/design/DAHfK1K9yKo/view">
                    Wallpaper template — Night (1920×1080)
                  </a>
                </li>
                <li>
                  <a className="link-underlined" href="https://www.canva.com/design/DAHfK_UvkOc/view">
                    Wallpaper template — Phone (1170×2532)
                  </a>
                </li>
              </ul>
              <p>
                The glyph set above is also exported as transparent 512px PNGs (ink version
                linked below; replace <code>-ink</code> with <code>-white</code> in the URL
                for the night set) — upload them in Canva&apos;s Uploads panel and they
                behave like any other element:
              </p>
              <ul>
                {(
                  [
                    ["Flag", "flag"],
                    ["Open book", "book-open"],
                    ["Rose", "rose"],
                    ["Documents", "documents"],
                    ["Capitol", "capitol"],
                    ["Helix", "helix"],
                    ["Triangle", "triangle"],
                    ["Magnifier", "magnifier"],
                    ["Rising graph", "graph"],
                    ["Leaf", "leaf"],
                    ["The seal", "seal"],
                  ] as const
                ).map(([label, file]) => (
                  <li key={file}>
                    <a className="link-underlined" href={`/design/glyphs/${file}-ink.png`} download>
                      {label} — ink PNG
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </GlassCard>
      </div>
    </>
  );
}
