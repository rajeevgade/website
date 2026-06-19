import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SkillTagsProps {
  skills: string[];
  className?: string;
}

export function SkillTags({ skills, className }: SkillTagsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {skills.map((skill) => (
        <Badge key={skill} variant="secondary" className="font-normal">
          {skill}
        </Badge>
      ))}
    </div>
  );
}
