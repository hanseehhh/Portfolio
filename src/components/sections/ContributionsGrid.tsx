'use client';

import { motion } from "framer-motion";
import { GITHUB_USERNAME, levelFor, type ContributionDay } from "@/lib/github";

/** GitHub's own dark-theme palette, so the grid reads the way it does on GitHub. */
const LEVEL_COLOR = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"] as const;

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

/**
 * Label the first week column of each month.
 *
 * Columns are only 11px wide, so two labels fewer than three columns apart
 * would overlap. That happens when the calendar opens mid-month: week 0 is the
 * tail of one month and week 1 already starts the next. In that case the
 * leading partial month is dropped, keeping the full one — same as GitHub.
 */
function monthLabels(weeks: ContributionDay[][]) {
  const labels: (string | null)[] = weeks.map(() => null);

  const starts: { index: number; month: number }[] = [];
  let previousMonth = -1;

  weeks.forEach((week, i) => {
    const first = week[0];
    if (!first) return;

    const month = new Date(first.date).getMonth();
    if (month === previousMonth) return;

    previousMonth = month;
    starts.push({ index: i, month });
  });

  starts.forEach(({ index, month }, i) => {
    const next = starts[i + 1];
    if (next && next.index - index < 3) return;
    labels[index] = MONTHS[month];
  });

  return labels;
}

export function ContributionsGrid({ weeks }: { weeks: ContributionDay[][] }) {
  const max = Math.max(...weeks.flat().map((d) => d.count), 0);
  const labels = monthLabels(weeks);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0d1117] p-5"
    >
      {/* Columns are flex-1 so the calendar stretches to the panel's width
          instead of sitting at a fixed 11px and leaving the panel half empty.
          min-w on the wrapper keeps the squares from collapsing on narrow
          screens — below that the panel scrolls horizontally instead. */}
      <div className="flex w-full min-w-[780px] flex-col gap-5">
        <div className="flex flex-col gap-2">
          {/* Month ruler — same flex-1 tracks, so labels stay over their week */}
          <div className="flex gap-[3px] pl-8">
            {labels.map((label, i) => (
              <div key={i} className="relative h-3 flex-1">
                {label && (
                  <span className="absolute left-0 top-0 whitespace-nowrap text-[10px] text-zinc-500">
                    {label}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-[3px]">
            {/* Weekday ruler — alternating rows, like GitHub. The cells are
                flex-1 so they track the square height, which now varies. */}
            <div className="mr-1 flex w-7 shrink-0 flex-col gap-[3px]">
              {["", "Mon", "", "Wed", "", "Fri", ""].map((day, i) => (
                <div
                  key={i}
                  className="flex flex-1 items-center text-[10px] text-zinc-500"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* One column per week, wiping in left to right. The delay is set
                per column rather than with staggerChildren: nested inside the
                panel's own motion component the variant tree does not
                propagate, so the children never leave their initial state. */}
            <div className="flex flex-1 gap-[3px]">
              {weeks.map((week, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-60px" }}
                  transition={{ duration: 0.35, ease: EASE, delay: i * 0.012 }}
                  className="flex flex-1 flex-col gap-[3px]"
                >
                  {week.map(({ date, count }) => (
                    <div
                      key={date}
                      title={`${count} contribution${count === 1 ? "" : "s"} on ${date}`}
                      className="aspect-square w-full rounded-[2px] transition-transform duration-200 hover:scale-125"
                      style={{ backgroundColor: LEVEL_COLOR[levelFor(count, max)] }}
                    />
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 transition-colors hover:text-white"
          >
            @{GITHUB_USERNAME} on GitHub
          </a>

          <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
            <span>Less</span>
            {LEVEL_COLOR.map((color) => (
              <span
                key={color}
                className="h-[11px] w-[11px] rounded-[2px]"
                style={{ backgroundColor: color }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
