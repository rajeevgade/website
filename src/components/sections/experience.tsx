import { Download } from "lucide-react";
import Link from "next/link";
import { experience } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section id="experience" className="border-t border-border">
      <SectionHeading
        title="Experience"
        subtitle="10+ years across healthcare, enterprise, e-commerce, education, and business platforms."
      />

      <div className="max-w-2xl">
        <ol className="relative">
          {experience.map((item, index) => (
            <li
              key={`${item.company}-${item.period}`}
              className={cn(
                "relative pb-10 pl-7 last:pb-0",
                item.compact && "pb-8"
              )}
            >
              {index < experience.length - 1 && (
                <span
                  className="absolute top-2 left-[5px] h-full w-px bg-border"
                  aria-hidden="true"
                />
              )}

              <span
                className={cn(
                  "absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-background",
                  item.current
                    ? "bg-foreground"
                    : "bg-muted-foreground/40"
                )}
                aria-hidden="true"
              />

              <article
                className={cn(
                  item.current &&
                    "rounded-lg border border-border bg-muted/30 p-4 sm:p-5"
                )}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3
                      className={cn(
                        "text-foreground",
                        item.current ? "text-base" : "text-sm font-medium",
                        item.compact && !item.current && "text-sm"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.company}
                      <span className="hidden sm:inline"> · </span>
                      <span className="block sm:inline">{item.location}</span>
                    </p>
                  </div>
                  <p className="shrink-0 text-sm text-muted-foreground">
                    {item.period}
                  </p>
                </div>

                <p
                  className={cn(
                    "mt-2 text-[15px] leading-6 text-muted-foreground",
                    item.compact && "text-sm leading-5"
                  )}
                >
                  {item.summary}
                </p>

                <ul
                  className={cn("mt-3 space-y-1.5", item.compact && "mt-2")}
                >
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className={cn(
                        "flex gap-2.5 text-muted-foreground",
                        item.compact
                          ? "text-sm leading-5"
                          : "text-[15px] leading-6"
                      )}
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                {item.relatedProjects && item.relatedProjects.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      Related projects
                    </p>
                    <ul className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-1">
                      {item.relatedProjects.map((project) => (
                        <li key={project.href}>
                          <Link
                            href={project.href}
                            className="text-sm text-foreground underline-offset-4 hover:underline"
                          >
                            {project.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Button
            nativeButton={false}
            render={
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            variant="outline"
          >
            <Download data-icon="inline-start" />
            View full resume
          </Button>
        </div>
      </div>
    </Section>
  );
}
