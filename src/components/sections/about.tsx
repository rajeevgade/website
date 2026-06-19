import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <Section id="about" className="border-t border-border">
      <SectionHeading title="About" />
      <div className="max-w-2xl space-y-4 text-[15px] leading-6 text-muted-foreground">
        <p>
          I&apos;m a Lead Software Engineer with 10+ years shipping production
          web and mobile software. Most of my recent work is in healthcare at
          Swing Therapeutics — clinician-facing tools, API integrations, and
          AWS serverless infrastructure behind a regulated product.
        </p>
        <p>
          I lead 2–4 engineers on feature delivery: breaking down work, reviewing
          code, pairing on hard problems, and coordinating with QA and support
          before release. I care about whether the software works in
          production — loading states, error paths, workflow friction, and the
          support tickets that follow when those are wrong.
        </p>
        <p>
          Outside healthcare, I&apos;ve delivered client websites and open-source
          frontend tools. I use AI assistants (Cursor, Claude, Copilot) to move
          faster on implementation and debugging, but I validate everything
          through review, tests, and reproduction before it ships.
        </p>
      </div>
    </Section>
  );
}
