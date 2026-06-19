import { experience } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <Section id="experience" className="border-t border-border">
      <SectionHeading
        title="Experience"
        subtitle="Healthcare product engineering with full-stack ownership and small-team technical leadership."
      />
      <div className="space-y-8">
        {experience.map((item) => (
          <div key={item.company} className="max-w-2xl">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-base text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.company}</p>
              </div>
              <p className="text-sm text-muted-foreground">{item.period}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {item.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-[15px] leading-6 text-muted-foreground"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
