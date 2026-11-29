import { Hero, About, Services, Projects, Contributions, Contact } from "@/components/sections";
import { Marquee, SectionDivider } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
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
