import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const productFlow = [
  "User constraints",
  "Structured API request",
  "LangGraph orchestration",
  "Task-specific LLM calls",
  "Deterministic validation",
  "Persistence",
  "Observability",
  "Measured optimization",
];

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
        subtitle="AI tools accelerate day-to-day engineering. Production AI products need structured workflows, validation, and measurement."
      />

      <div className="mb-10 max-w-3xl rounded-lg border border-border p-5">
        <h3 className="text-sm font-medium text-foreground">
          Product example: RecipePilot AI
        </h3>
        <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
          RecipePilot AI is my concrete implementation of this approach — a
          production-deployed cooking assistant that turns structured constraints
          into validated recipes through LangGraph, OpenAI structured outputs,
          deterministic Python checks, PostgreSQL persistence, and per-node
          observability.
        </p>
        <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-muted-foreground">
          {productFlow.map((step, index) => (
            <li key={step} className="inline-flex items-center gap-2">
              <span className="rounded-md border border-border bg-muted/30 px-2 py-1 text-foreground">
                {step}
              </span>
              {index < productFlow.length - 1 && (
                <span aria-hidden="true">→</span>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-4">
          <Button
            nativeButton={false}
            render={<Link href="/projects/recipepilot-ai" />}
            variant="outline"
            size="sm"
          >
            View RecipePilot AI case study
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>

      <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-medium text-foreground">
            Day-to-day AI tooling
          </h3>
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
            Whether the AI is an assistant in my editor or a node in a product
            workflow, I treat its output as a draft until review, tests, and
            reproduction say otherwise.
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
