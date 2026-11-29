const ITEMS = [
  "UI/UX Design",
  "Web Development",
  "App Development",
  "Prototyping",
  "Design Systems",
  "Front-End Engineering",
];

/**
 * Full-bleed black band between sections. The page is otherwise white top to
 * bottom; this breaks that run and gives the layout a light–dark–light rhythm
 * without restyling any existing section.
 *
 * The track slides exactly -50%, which is a whole number of copies, so the
 * content lines up with where it started and the loop has no seam.
 *
 * COPIES must be even, and half of them has to be wider than the widest
 * screen this runs on. With two copies one copy measured 1393px against a
 * 1400px band: 7px short here, and hundreds of pixels short on a wide
 * monitor, which is why the band ran out of text. Six copies means three
 * (~4180px) are always on hand.
 */
const COPIES = 6;
export function Marquee() {
  return (
    <div
      aria-hidden
      className="relative w-full overflow-hidden border-y border-zinc-800 bg-zinc-950 py-5"
    >
      <div className="marquee-track flex w-max">
        {Array.from({ length: COPIES }, (_, copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {ITEMS.map((item) => (
              <span key={item} className="flex items-center">
                <span className="whitespace-nowrap px-8 text-sm font-semibold uppercase tracking-[0.2em] text-white">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Fade the ends so items enter and leave instead of being clipped */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />
    </div>
  );
}
