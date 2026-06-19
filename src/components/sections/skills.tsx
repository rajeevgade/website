import { skillGroups } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillTags } from "@/components/ui/skill-tags";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Skills() {
  return (
    <Section id="skills" className="border-t border-border">
      <SectionHeading
        title="Skills"
        subtitle="Full-stack, mobile, backend, cloud, and AI-assisted engineering across production systems."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <Card key={group.title} className="border-border shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{group.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <SkillTags skills={group.skills} />
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
