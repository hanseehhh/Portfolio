'use client';

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ScrollReveal } from "@/components/ui";

// Client-only: Folder resolves `color` through a <canvas>, which silently
// falls back to its default blue when `document` is undefined. Server
// rendering baked that fallback into the static HTML and hydration did not
// correct the inline style, so the folder shipped blue in production.
const Folder = dynamic(() => import("@/components/ui/Folder"), { ssr: false });

type LanyardComponent = typeof import("@/components/ui/Lanyard")["default"];

const HELVETICA = "Helvetica, 'Helvetica Neue', Arial, sans-serif";

const CONTACT_LINKS = [
  {
    label: "GitHub",
    value: "github.com/hanseehhh",
    href: "https://github.com/hanseehhh",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/hanseehhh",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Behance",
    value: "behance.net/hanseehhh",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 7h7.5a3 3 0 0 1 0 6H2V7z" />
        <path d="M2 13h8.5a3.5 3.5 0 0 1 0 7H2v-7z" />
        <path d="M14 8h8" />
        <path d="M22 14c0-2.2-1.8-4-4-4s-4 1.8-4 4 1.8 4 4 4c1.5 0 2.8-.8 3.5-2" />
      </svg>
    ),
  },
  {
    label: "Dribbble",
    value: "dribbble.com/hanseehhh",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
      </svg>
    ),
  },
];

export function Contact() {
  // Controlled so the folder can animate open instead of mounting already
  // open. Driven by visibility: firing on mount would play the animation far
  // above the fold, where nobody sees it.
  const [folderOpen, setFolderOpen] = useState(false);
  const folderRef = useRef<HTMLDivElement>(null);

  // three.js is ~820KB, the heaviest thing on the site, for a decoration at the
  // very bottom of the page. next/dynamic was not enough: Next preloads those
  // chunks during hydration, so they still arrived on first paint. Importing
  // by hand from inside the observer is what actually defers the download.
  // `rootMargin` starts it a screen early so it is ready on arrival.
  const [Lanyard, setLanyard] = useState<LanyardComponent | null>(null);
  const lanyardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lanyardRef.current;
    if (!el) return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/components/ui/Lanyard").then((mod) => {
          if (!cancelled) setLanyard(() => mod.default);
        });
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = folderRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFolderOpen(entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 py-16 sm:px-8 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <ScrollReveal direction="none">
          <div className="relative mb-4 text-center">
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[5rem] font-black uppercase leading-none tracking-widest text-zinc-100 sm:text-[8rem] lg:text-[10rem]"
              style={{ fontFamily: HELVETICA }}
              aria-hidden
            >
              CONTACT
            </span>

            <div className="relative z-10 py-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-400" style={{ fontFamily: HELVETICA }}>
                Get In Touch
              </p>
              <h2 className="text-4xl font-black text-zinc-900 sm:text-5xl" style={{ fontFamily: HELVETICA }}>
                {"Let's"} <span className="text-zinc-400">Work Together</span>
              </h2>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="mx-auto mb-12 max-w-2xl text-center text-base leading-relaxed text-zinc-500" style={{ fontFamily: HELVETICA }}>
            Punya ide proyek, mau kolaborasi, atau sekadar ingin ngobrol?
            Saya terbuka untuk berbagai kesempatan — dari freelance hingga full-time.
            Jangan ragu untuk menghubungi saya, mari kita wujudkan sesuatu yang luar biasa bersama.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center">
          <ScrollReveal direction="left">
            <div ref={folderRef} className="flex min-h-[320px] flex-col items-center justify-center gap-4">
              {/* Scaled per breakpoint: the opened spread is ~550px wide, which
                  overruns a phone screen and the narrower half-column at lg.
                  A transform keeps the component's own geometry untouched. */}
              <div className="scale-[0.6] sm:scale-100 lg:scale-[0.8] xl:scale-100">
              {/* Each paper is one contact; clicking it opens that profile.
                  The same links also exist as plain anchors in the footer, so
                  nothing here is the only route to them. */}
              <Folder
                label="Connect Here"
                open={folderOpen}
                onOpenChange={setFolderOpen}
                theme="light"
                color="#18181b"
                paperColor="#ffffff"
                size={1.1}
                items={CONTACT_LINKS.map(({ label, icon }) => ({
                  // `content` replaces the component's default skeleton card,
                  // so each paper is just the brand mark. Sizing off
                  // --folder-scale keeps it in step with the `size` prop.
                  content: (
                    <div
                      className="flex h-full w-full items-center justify-center text-zinc-800"
                      title={label}
                      aria-label={label}
                    >
                      <span
                        className="block [&>svg]:h-full [&>svg]:w-full"
                        style={{
                          width: "calc(34px * var(--folder-scale))",
                          height: "calc(34px * var(--folder-scale))",
                        }}
                      >
                        {icon}
                      </span>
                    </div>
                  ),
                }))}
                onItemClick={(_item, index) => {
                  const href = CONTACT_LINKS[index]?.href;
                  if (href && href !== "#") {
                    window.open(href, "_blank", "noopener,noreferrer");
                  }
                }}
              />
              </div>

              <p
                className="text-xs text-zinc-400"
                style={{ fontFamily: HELVETICA }}
              >
                Click The Folder
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            {/* Lanyard renders into a canvas sized to its parent, so the
                height has to be explicit — w-full/h-full would collapse. */}
            <div
              ref={lanyardRef}
              className="relative mx-auto h-[460px] w-full max-w-sm sm:h-[560px] sm:max-w-none lg:h-[660px]"
            >
              {Lanyard && (
              <Lanyard
                frontImage="/me/photo_2.jpeg"
                cardColor="#ffffff"
                strapColor="#18181b"
                metal="silver"
                finish="glossy"
                anchor="center"
                size={0.6}
              />
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}