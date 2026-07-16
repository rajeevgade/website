import { ProjectCard } from "@/components/projects/project-card";
import { getProjectsByCategory } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Project } from "@/types";

interface ProjectsListProps {
  showHeading?: boolean;
  limit?: number;
}

function sortFeaturedFirst(projects: Project[]) {
  return [...projects].sort((a, b) => {
    if (a.featured === b.featured) return 0;
    return a.featured ? -1 : 1;
  });
}

export function ProjectsList({ showHeading = true, limit }: ProjectsListProps) {
  const { professional, publicAndClient, building } = getProjectsByCategory();

  const sections = [
    { label: "Professional Work", projects: professional },
    { label: "Public / Client Projects", projects: publicAndClient },
    { label: "Currently Building", projects: building },
  ];

  return (
    <div className="space-y-12">
      {showHeading && (
        <SectionHeading
          title="Projects"
          subtitle="Selected work with notes on ownership, technical decisions, and what shipped — including AI engineering and full-stack product work."
        />
      )}
      {sections.map((section) => {
        const ordered = sortFeaturedFirst(section.projects);
        const items = limit ? ordered.slice(0, limit) : ordered;
        if (items.length === 0) return null;

        return (
          <div key={section.label}>
            <h3 className="mb-4 text-sm font-medium text-foreground">
              {section.label}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
