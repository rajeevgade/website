import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import type { Project, ProjectSection } from "@/types";
import { Button } from "@/components/ui/button";
import { SkillTags } from "@/components/ui/skill-tags";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ProjectAbstractVisual } from "@/components/projects/project-abstract-visual";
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

function ArchitectureDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-2" aria-label="System architecture flow">
      {steps.map((step, index) => (
        <li key={step} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[15px] leading-6 text-foreground">
            {step.replace(/^→\s*/, "")}
          </div>
          {index < steps.length - 1 && (
            <span
              className="px-1 text-sm text-muted-foreground sm:rotate-0"
              aria-hidden="true"
            >
              ↓
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function WorkflowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-foreground" aria-hidden="true" />
          LLM-powered
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2 rounded-full bg-muted-foreground/50"
            aria-hidden="true"
          />
          Deterministic Python
        </span>
      </div>
      <ol className="space-y-2" aria-label="LangGraph workflow stages">
        {steps.map((step) => {
          const isLlm = step.includes("— LLM");
          const isFailure = step.toLowerCase().includes("failure");
          const label = step.replace(/\s—\s(LLM|Python)$/, "");

          return (
            <li
              key={step}
              className={cn(
                "rounded-lg border px-3 py-2 text-[15px] leading-6",
                isFailure
                  ? "border-dashed border-border text-muted-foreground"
                  : isLlm
                    ? "border-border bg-muted/40 text-foreground"
                    : "border-border text-muted-foreground"
              )}
            >
              <span className="font-medium text-foreground">{label}</span>
              {!isFailure && (
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {isLlm ? "LLM-powered stage" : "Deterministic Python stage"}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function MetricsGrid({ items }: { items: string[] }) {
  const note = items.find((item) => item.startsWith("Note:"));
  const metrics = items.filter((item) => !item.startsWith("Note:"));

  return (
    <div className="space-y-3">
      <dl className="grid gap-3 sm:grid-cols-2">
        {metrics.map((item) => {
          const [label, value] = item.split(":").map((part) => part.trim());
          return (
            <div
              key={item}
              className="rounded-lg border border-border px-3 py-2"
            >
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-[15px] text-foreground">{value}</dd>
            </div>
          );
        })}
      </dl>
      {note && (
        <p className="text-sm leading-6 text-muted-foreground">{note}</p>
      )}
    </div>
  );
}

function MediaPlaceholders({
  placeholders,
}: {
  placeholders: NonNullable<Project["mediaPlaceholders"]>;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {placeholders.map((item) => (
        <figure
          key={item.id}
          className="flex min-h-28 flex-col items-start justify-center rounded-lg border border-dashed border-border bg-muted/20 px-4 py-6"
          aria-label={item.alt}
        >
          <figcaption className="text-sm font-medium text-foreground">
            {item.label}
          </figcaption>
          <p className="mt-1 text-xs text-muted-foreground">
            Screenshot placeholder · {item.id}
          </p>
        </figure>
      ))}
    </div>
  );
}

function renderSectionBody(section: ProjectSection, project: Project) {
  const items = Array.isArray(section.content) ? section.content : null;

  switch (section.variant) {
    case "architecture":
      return items ? (
        <ArchitectureDiagram steps={items} />
      ) : (
        <SectionContent content={section.content} />
      );
    case "workflow":
      return items ? (
        <WorkflowDiagram steps={items} />
      ) : (
        <SectionContent content={section.content} />
      );
    case "metrics":
      return items ? (
        <MetricsGrid items={items} />
      ) : (
        <SectionContent content={section.content} />
      );
    case "media":
      return project.mediaPlaceholders?.length ? (
        <MediaPlaceholders placeholders={project.mediaPlaceholders} />
      ) : (
        <SectionContent content={section.content} />
      );
    default:
      return <SectionContent content={section.content} />;
  }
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
            {project.featured && <Badge>Featured</Badge>}
            {project.category === "building" && (
              <Badge variant="secondary">In progress</Badge>
            )}
          </div>
          <h1 className="text-2xl text-foreground sm:text-3xl">
            {project.title}
          </h1>
          {(project.organization || project.roleLabel) && (
            <p className="mt-1 text-sm text-muted-foreground">
              {[project.organization, project.roleLabel]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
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
                      aria-label={`${project.title} live demo`}
                    />
                  }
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
            </div>
          )}
          {project.abstractVisual && (
            <div className="mt-6">
              <ProjectAbstractVisual visual={project.abstractVisual} />
            </div>
          )}
          {!project.abstractVisual && project.mediaPlaceholders?.[0] && (
            <div className="mt-6">
              <MediaPlaceholders
                placeholders={[project.mediaPlaceholders[0]]}
              />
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
              {renderSectionBody(section, project)}
            </section>
          ))}

          {project.relatedProjects && project.relatedProjects.length > 0 && (
            <section className="border-t border-border pt-10">
              <h2 className="mb-3 text-base font-medium text-foreground">
                Related Projects
              </h2>
              <ul className="space-y-2">
                {project.relatedProjects.map((related) => (
                  <li key={related.href}>
                    <Link
                      href={related.href}
                      className="text-[15px] text-foreground underline-offset-4 hover:underline"
                    >
                      {related.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Container>
    </article>
  );
}
