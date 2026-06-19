import {
  Cloud,
  Layers,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { whatIDoCards } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const iconMap: Record<string, LucideIcon> = {
  layers: Layers,
  smartphone: Smartphone,
  cloud: Cloud,
  sparkles: Sparkles,
  users: Users,
};

export function WhatIDo() {
  return (
    <Section>
      <SectionHeading
        title="What I Do"
        subtitle="Full-stack systems, mobile apps, cloud infrastructure, integrations, and technical leadership."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {whatIDoCards.map((card) => {
          const Icon = iconMap[card.icon] ?? Layers;
          return (
            <div key={card.title} className="space-y-2">
              <div className="flex items-center gap-2">
                <Icon className="size-4 text-muted-foreground" />
                <h3 className="text-sm font-medium text-foreground">
                  {card.title}
                </h3>
              </div>
              <p className="text-[15px] leading-6 text-muted-foreground">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
