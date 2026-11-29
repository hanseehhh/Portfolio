import { ScrollReveal } from "@/components/ui";
import { getContributions } from "@/lib/github";
import { ContributionsGrid } from "./ContributionsGrid";

const HELVETICA = "Helvetica, 'Helvetica Neue', Arial, sans-serif";

export async function Contributions() {
  const calendar = await getContributions();

  // No token or GitHub unreachable — leave the section out entirely.
  if (!calendar) return null;

  const { total, weeks } = calendar;

  return (
    <section
      id="contributions"
      className="px-4 pb-16 sm:px-8 lg:px-16"
      style={{ fontFamily: HELVETICA }}
    >
      {/* max-w-7xl, not 1400px: this has to line up with the Services block
          directly above it, which uses max-w-7xl. */}
      <div className="mx-auto w-full max-w-7xl">
        {/* Full container width, so this lines up with the Services content
            above it. The heading stays outside the panel's scroller — put
            inside it, it stretches to the calendar's width and scrolls away. */}
        <div>
          <ScrollReveal>
            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Activity
              </p>
              <h2 className="text-2xl font-black text-zinc-900 sm:text-3xl">
                {total.toLocaleString("en-US")}{" "}
                <span className="text-zinc-400">contributions in the last year</span>
              </h2>
            </div>
          </ScrollReveal>

          <ContributionsGrid weeks={weeks} />
        </div>
      </div>
    </section>
  );
}
