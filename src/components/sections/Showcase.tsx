'use client';

import dynamic from "next/dynamic";

// Client-only: the carousel draws through WebGL (ogl) and reads the DOM on
// mount, so there is nothing meaningful for the server to render.
const FlexCarousel = dynamic(() => import("@/components/ui/FlexCarousel"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

// Placeholder art generated into /public/dummy — swap these for real work.
const ITEMS = [
  { src: "/dummy/01.jpg", alt: "Placeholder one", title: "Dummy 01" },
  { src: "/dummy/02.jpg", alt: "Placeholder two", title: "Dummy 02" },
  { src: "/dummy/03.jpg", alt: "Placeholder three", title: "Dummy 03" },
  { src: "/dummy/04.jpg", alt: "Placeholder four", title: "Dummy 04" },
  { src: "/dummy/05.jpg", alt: "Placeholder five", title: "Dummy 05" },
  { src: "/dummy/06.jpg", alt: "Placeholder six", title: "Dummy 06" },
];

/**
 * Full-bleed band between Hero and About.
 *
 * No `id` and no entry in NAV_LINKS on purpose: this is a visual interlude,
 * not a destination, so the navbar should neither link to it nor mark it
 * active while scrolling past.
 */
export function Showcase() {
  return (
    <section className="relative w-full overflow-hidden py-10">
      {/* The carousel is `h-full`, so the band's height is set here. */}
      <div className="h-[58vh] min-h-[340px] w-full">
        <FlexCarousel
          items={ITEMS}
          cardHeight={0.52}
          gap={14}
          radius={16}
          // Default is true, which swallows vertical wheel events: the page
          // would not scroll past this band until all six cards had been
          // stepped through. Off, the page scrolls normally and the carousel
          // is driven by drag, horizontal wheel/trackpad, and arrow keys.
          autoplay
          interval={2.2}
          captureWheel={false}
          // The component's root is `overflow-hidden overscroll-contain`,
          // which makes it a scroll container that cannot scroll and refuses
          // to chain — so the page stayed put even with captureWheel off.
          // Inline beats the class.
          style={{ overscrollBehavior: "auto" }}
        />
      </div>
    </section>
  );
}
