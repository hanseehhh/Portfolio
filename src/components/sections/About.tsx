import Image from "next/image";
import { ScrollReveal } from "@/components/ui";

const HELVETICA = "Helvetica, 'Helvetica Neue', Arial, sans-serif";

const STAR_CLIP =
  "polygon(50% 0%,58% 8%,68% 4%,72% 15%,84% 15%,84% 27%,96% 32%,92% 43%,100% 50%,92% 57%,96% 68%,84% 73%,84% 85%,72% 85%,68% 96%,58% 92%,50% 100%,42% 92%,32% 96%,28% 85%,16% 85%,16% 73%,4% 68%,8% 57%,0% 50%,8% 43%,4% 32%,16% 27%,16% 15%,28% 15%,32% 4%,42% 8%)";

const SOCIALS = [
  {
    label: "Dribbble",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Behance",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 7h7.5a3 3 0 0 1 0 6H2V7z" />
        <path d="M2 13h8.5a3.5 3.5 0 0 1 0 7H2v-7z" />
        <path d="M14 8h8" />
        <path d="M22 14c0-2.2-1.8-4-4-4s-4 1.8-4 4 1.8 4 4 4c1.5 0 2.8-.8 3.5-2" />
      </svg>
    ),
  },
];

const EXPERIENCES: {
  year: string;
  title: string;
  subtitle: string;
  duration: string;
  detail?: string;
}[] = [
  {
    year: "2023 - 2026",
    title: "Tarumanagara University",
    subtitle: "Technology Informatics Faculty",
    duration: "3 years",
    detail: "GPA: 3.8/4.0",
  },
  {
    year: "2024 - Recent",
    title: "Vistora",
    subtitle: "Head Team Developer",
    duration: "2 years",
  },
  {
    year: "2025 - 2027",
    title: "Yayasan Tarumanagara",
    subtitle: "Front-End Developer",
    duration: "2 years",
  },
  {
    year: "2026 - Recent",
    title: "MTM Healthcare",
    subtitle: "App Developer",
    duration: "1 year",
  },
];

export function About() {
  return (
    <section id="about" className="flex min-h-screen flex-col justify-center px-4 py-16 sm:px-8 lg:px-16">
      <ScrollReveal>
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-center md:gap-10 lg:gap-16">

            <ScrollReveal direction="left" className="shrink-0">
              <div
                className="relative h-72 w-72 overflow-hidden lg:h-80 lg:w-80"
                style={{
                  clipPath: STAR_CLIP,
                  filter: "drop-shadow(0px 12px 40px rgba(235, 228, 215, 0.95))",
                }}
              >
                <Image
                  src="/me/photo_1.jpeg"
                  alt="Hans Thobie Sachio"
                  fill
                  sizes="(max-width: 1024px) 288px, 320px"
                  className="object-cover"
                  priority
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" className="flex-1">
              <div className="flex flex-col gap-5">
                <h2
                  className="text-4xl font-black leading-snug text-zinc-900 sm:text-5xl"
                  style={{ fontFamily: HELVETICA }}
                >
                  Hello!
                  <br />
                  I&apos;m Hans Thobie Sachio
                </h2>
                <p className="text-base leading-relaxed text-zinc-500" style={{ fontFamily: HELVETICA }}>
                  An Information Technology student exploring the intersection of technology and design.
                </p>
                <p className="text-base leading-relaxed text-zinc-500" style={{ fontFamily: HELVETICA }}>
                  I explore how technology and design can intersect to create meaningful user experiences.
                  To me, design is more than just aesthetics — it&apos;s a tool to solve problems, tell stories,
                  and craft products that are not only functional but also emotionally engaging and visually compelling.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2} className="shrink-0">
              <div className="flex flex-col gap-3">
                {SOCIALS.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-md border border-zinc-200 px-4 py-2.5 text-sm text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900"
                    style={{ fontFamily: HELVETICA }}
                  >
                    {icon}
                    {label}
                  </a>
                ))}
              </div>
            </ScrollReveal>

          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="mx-auto mt-16 w-full max-w-[1400px]">
          <p className="mb-10 text-center text-xs font-semibold uppercase tracking-widest text-zinc-400" style={{ fontFamily: HELVETICA }}>
            Experience
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCES.map(({ year, title, subtitle, duration, detail }, i) => (
              <ScrollReveal key={i} delay={0.1 + i * 0.15} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-colors duration-300 hover:border-zinc-400 hover:bg-white">
                  <span
                    className="w-fit rounded-md border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-zinc-500"
                    style={{ fontFamily: HELVETICA }}
                  >
                    {year}
                  </span>

                  <h3
                    className="mt-4 text-lg font-bold leading-snug text-zinc-900 sm:text-xl"
                    style={{ fontFamily: HELVETICA }}
                  >
                    {title}
                  </h3>
                  <p
                    className="mt-1.5 text-sm text-zinc-500 sm:text-base"
                    style={{ fontFamily: HELVETICA }}
                  >
                    {subtitle}
                  </p>

                  <p className="mt-auto pt-4 text-sm text-zinc-400" style={{ fontFamily: HELVETICA }}>
                    {duration}
                    {detail && <span className="text-zinc-300"> · </span>}
                    {detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}