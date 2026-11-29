import { Hero, About, Services, Projects, Contributions, Contact, Showcase } from "@/components/sections";
import { Marquee, SectionDivider } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <About />
      <SectionDivider />
      <Services />
      <Contributions />
      <Marquee />
      <Projects />
      <SectionDivider />
      <Contact />
    </>
  );
}
