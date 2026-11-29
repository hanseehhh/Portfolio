import { Hero, About, Services, Projects, Contributions, Contact } from "@/components/sections";
import { SectionDivider } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SectionDivider />
      <Services />
      <Contributions />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Contact />
    </>
  );
}
