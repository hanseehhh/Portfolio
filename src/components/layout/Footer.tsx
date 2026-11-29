import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, PROJECTS } from "@/lib/constants";

const HELVETICA = "Helvetica, 'Helvetica Neue', Arial, sans-serif";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/hanseehhh",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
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
];

export function Footer() {
  const year = new Date().getFullYear();

  const columns = [
    {
      heading: "Navigate",
      links: NAV_LINKS.map(({ label, href }) => ({ label, href })),
    },
    {
      heading: "Work",
      links: [
        ...PROJECTS.map(({ title, slug }) => ({
          label: title,
          href: `/projects/${slug}`,
        })),
        { label: "All Projects", href: "/projects" },
      ],
    },
    {
      heading: "Connect",
      links: SOCIALS.map(({ label, href }) => ({ label, href })),
    },
  ];

  return (
    <footer
      className="relative z-10 rounded-t-[2.5rem] border border-b-0 border-zinc-200 bg-white px-4 pt-14 sm:px-8 lg:px-16"
      style={{ fontFamily: HELVETICA }}
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* One flat grid so all four columns share the same width. Nesting the
            link columns inside a single track made them narrower than the
            identity column. */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
          {/* Identity */}
          <div className="flex flex-col items-start gap-5">
            <Image
              src="/icon/logo_black.png"
              alt="hanseeeh"
              width={130}
              height={20}
              className="object-contain"
            />

            <p className="text-sm leading-relaxed text-zinc-500">
              Information Technology student building products that are functional,
              emotionally engaging, and visually compelling.
            </p>

            <div className="flex items-center gap-4">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-zinc-400 transition-colors hover:text-zinc-900"
                >
                  {icon}
                </a>
              ))}
            </div>

            <p className="text-xs text-zinc-400">
              © {year} Hans Thobie Sachio. All rights reserved.
            </p>
          </div>

          {/* Link columns */}
          {columns.map(({ heading, links }) => (
            <div key={heading} className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-zinc-900">{heading}</h3>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={`${heading}-${label}`}>
                    {href.startsWith("http") ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* Oversized wordmark, deliberately cropped.
          The logo is 1706x265. Locking the box to 1706x238 makes it 90% of the
          glyph height, so the bottom tenth is cut off by the page edge. Using
          an aspect ratio rather than a fixed height keeps that 10% exact at
          every width. */}
      <div className="relative -mx-4 mt-12 aspect-[1706/238] overflow-hidden sm:-mx-8 lg:-mx-16">
        <Image
          src="/icon/logo_black.png"
          alt=""
          aria-hidden
          width={1706}
          height={265}
          className="absolute inset-x-0 top-0 h-auto w-full"
          priority={false}
        />
      </div>
    </footer>
  );
}
