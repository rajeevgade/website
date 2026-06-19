import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectsList } from "@/components/projects/projects-list";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export function ProjectsPreview() {
  return (
    <Section id="projects-preview" className="border-t border-border/40">
      <ProjectsList limit={2} />
      <div className="mt-10 text-center">
        <Button
          nativeButton={false}
          render={<Link href="/projects" />}
          variant="outline"
          size="lg"
        >
          View All Projects
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </Section>
  );
}
