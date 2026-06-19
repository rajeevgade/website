import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const practices = [
  "Exploring implementation options and tradeoffs before writing code",
  "Debugging production issues and tracing unfamiliar code paths",
  "Drafting tests and edge cases, then tightening them in review",
  "Summarizing diffs and documenting decisions",
];

const validation = [
  "Code review — my own and others'",
  "Unit and integration tests where they add signal",
  "Local reproduction and log analysis",
  "Fit with existing architecture and conventions",
  "QA pass before release on user-facing changes",
];

export function AIWorkflow() {
  return (
    <Section id="ai-workflow" className="border-t border-border">
      <SectionHeading
        title="AI Engineering Workflow"
        subtitle="AI tools speed up the work. Engineering judgment decides what ships."
      />
      <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-medium text-foreground">How I use AI</h3>
          <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
            I use Cursor, ChatGPT, Claude, and Copilot to explore approaches,
            debug faster, draft tests, and review unfamiliar code. They are
            accelerators — not sources of truth.
          </p>
          <ul className="mt-4 space-y-2">
            {practices.map((item) => (
              <li
                key={item}
                className="text-[15px] leading-6 text-muted-foreground"
              >
                — {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium text-foreground">
            How I validate output
          </h3>
          <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
            I treat AI output as a first draft. Nothing ships without the
            checks I&apos;d apply to any other code.
          </p>
          <ul className="mt-4 space-y-2">
            {validation.map((item) => (
              <li
                key={item}
                className="text-[15px] leading-6 text-muted-foreground"
              >
                — {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
