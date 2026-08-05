import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import type { Project } from "@/types";
import { Button } from "@/components/ui/button";
import { SkillTags } from "@/components/ui/skill-tags";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-normal">
          {project.categoryLabel}
        </Badge>
        {project.featured && (
          <Badge className="font-normal">Featured</Badge>
        )}
        {project.category === "building" && (
          <Badge variant="secondary" className="font-normal">
            In progress
          </Badge>
        )}
      </div>
      <h3 className="text-base font-medium text-foreground">{project.title}</h3>
      {project.organization && (
        <p className="mt-1 text-sm text-muted-foreground">
          {project.organization}
          {project.roleLabel ? ` · ${project.roleLabel}` : ""}
        </p>
      )}
      {!project.organization && project.subtitle && (
        <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
      )}
      {project.organization && project.subtitle && (
        <p className="mt-0.5 text-xs text-muted-foreground">{project.subtitle}</p>
      )}
      <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-6 text-muted-foreground">
        {project.description}
      </p>
      <div className="mt-4">
        <SkillTags skills={project.tags} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.liveUrl && (
          <Button
            nativeButton={false}
            render={
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
              />
            }
            variant="outline"
            size="sm"
          >
            <ExternalLink data-icon="inline-start" />
            Live Demo
          </Button>
        )}
        {project.githubUrl && (
          <Button
            nativeButton={false}
            render={
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
              />
            }
            variant="outline"
            size="sm"
          >
            <GitHubIcon data-icon="inline-start" />
            GitHub
          </Button>
        )}
        <Button
          nativeButton={false}
          render={
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`View project: ${project.title}`}
            />
          }
          variant="ghost"
          size="sm"
        >
          View Project
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </article>
  );
}
