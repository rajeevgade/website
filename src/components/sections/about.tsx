import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <Section id="about" className="border-t border-border">
      <SectionHeading title="About" />
      <div className="max-w-2xl space-y-4 text-[15px] leading-6 text-muted-foreground">
        <p>
          I&apos;m a Lead Software Engineer with 10+ years building production
          software across healthcare, e-commerce, education, enterprise systems,
          and client-facing business platforms. My work spans customer-facing
          applications, internal workflow tools, mobile apps, API integrations,
          and cloud/serverless infrastructure.
        </p>
        <p>
          At Swing Therapeutics (Mar 2022 – July 1, 2026), I led hands-on
          engineering across a React/Next.js internal operations platform, a React
          Native mobile application, Sanity content infrastructure, NestJS
          serverless REST integrations, and Python ETL pipelines — with a focus on
          release reliability, access control, and system maintainability.
          Previously, I built e-commerce systems at Spirit Hub, contributed to
          R&D IoT and enterprise web platforms at Charter Communications, and
          built custom learning platforms, LMS extensions, and interactive 3D
          training tools at American Technical Publishers.
        </p>
        <p>
          I provide technical leadership for small engineering teams: scoping
          work, reviewing code, mentoring developers, and coordinating with QA
          and support before release. I use AI-assisted tools to move faster on
          implementation and debugging, and I validate everything through review,
          tests, and reproduction before it ships.
        </p>
      </div>
    </Section>
  );
}
