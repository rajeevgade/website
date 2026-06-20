import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import type { Project } from "@/types";
import { Button } from "@/components/ui/button";
import { SkillTags } from "@/components/ui/skill-tags";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface ProjectDetailProps {
  project: Project;
}

function SectionContent({ content }: { content: string | string[] }) {
  if (Array.isArray(content)) {
    return (
      <ul className="space-y-2">
        {content.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-[15px] leading-6 text-muted-foreground"
          >
            <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" />
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="text-[15px] leading-6 text-muted-foreground">{content}</p>
  );
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <article>
      <Container className="py-10 sm:py-12">
        <Button
          nativeButton={false}
          render={<Link href="/projects" />}
          variant="ghost"
          size="sm"
          className="mb-6 -ml-2"
        >
          <ArrowLeft data-icon="inline-start" />
          Back to projects
        </Button>

        <header className="max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="outline">{project.categoryLabel}</Badge>
            {project.category === "building" && (
              <Badge variant="secondary">In progress</Badge>
            )}
          </div>
          <h1 className="text-2xl text-foreground sm:text-3xl">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="mt-1 text-sm text-muted-foreground">
              {project.subtitle}
            </p>
          )}
          <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-4">
            <SkillTags skills={project.tags} />
          </div>
          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.liveUrl && (
                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  size="sm"
                >
                  <ExternalLink data-icon="inline-start" />
                  Live demo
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
                    />
                  }
                  variant="outline"
                  size="sm"
                >
                  <GitHubIcon data-icon="inline-start" />
                  GitHub
                </Button>
              )}
            </div>
          )}
        </header>

        <div className="mt-12 max-w-2xl space-y-10">
          {project.sections.map((section, index) => (
            <section
              key={section.title}
              className={cn(index > 0 && "border-t border-border pt-10")}
            >
              <h2 className="mb-3 text-base font-medium text-foreground">
                {section.title}
              </h2>
              <SectionContent content={section.content} />
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
