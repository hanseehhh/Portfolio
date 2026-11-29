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
 * The track holds the list twice and slides exactly -50%, so the second copy
 * lands where the first began and the loop has no seam.
 */
export function Marquee() {
  return (
    <div
      aria-hidden
      className="relative w-full overflow-hidden border-y border-zinc-800 bg-zinc-950 py-5"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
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
