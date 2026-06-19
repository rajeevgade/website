import { Hero } from "@/components/sections/hero";
import { WhatIDo } from "@/components/sections/what-i-do";
import { About } from "@/components/sections/about";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { AIWorkflow } from "@/components/sections/ai-workflow";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIDo />
      <About />
      <ProjectsPreview />
      <Experience />
      <Skills />
      <AIWorkflow />
      <Contact />
    </>
  );
}
