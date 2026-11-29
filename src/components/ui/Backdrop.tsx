/**
 * Page-wide background. Four stacked layers, all in near-black at low alpha so
 * the page keeps its white identity but stops reading as flat paper:
 *
 *  1. dot grid      — fine texture, gives white cards something to sit on
 *  2. drifting orbs — two huge soft glows on a slow loop, so the page breathes
 *  3. grain         — SVG noise, takes the plastic sheen off large flat areas
 *  4. vignette      — darkens the far edges, pulls focus to the centre column
 *
 * Fixed and pointer-events-none; content sits above it via `relative z-10`.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* 1 — dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(24, 24, 27, 0.07) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* 2 — drifting orbs */}
      <div
        className="backdrop-orb absolute -left-[18%] top-[6%] h-[46vmax] w-[46vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(24, 24, 27, 0.10) 0%, rgba(24, 24, 27, 0.04) 45%, transparent 70%)",
        }}
      />
      <div
        className="backdrop-orb-alt absolute -right-[22%] top-[52%] h-[54vmax] w-[54vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(24, 24, 27, 0.09) 0%, rgba(24, 24, 27, 0.03) 50%, transparent 72%)",
        }}
      />

      {/* 3 — grain */}
      <div className="backdrop-grain absolute inset-0" />

      {/* 4 — edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(24, 24, 27, 0.06) 100%)",
        }}
      />
    </div>
  );
}
