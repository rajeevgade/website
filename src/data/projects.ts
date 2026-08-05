import type { Project, WhatIDoCard } from "@/types";

export const whatIDoCards: WhatIDoCard[] = [
  {
    title: "Full-Stack Engineering",
    description:
      "Customer-facing applications and internal platforms — React/TypeScript frontends, Node.js APIs, integrations, and production releases.",
    icon: "layers",
  },
  {
    title: "Mobile Development",
    description:
      "React Native mobile apps integrated with backend services, auth flows, and shared API layers across web and mobile.",
    icon: "smartphone",
  },
  {
    title: "Cloud & Serverless Infrastructure",
    description:
      "AWS Lambda and API Gateway behind Serverless Framework IaC — environment config, deployments, and production debugging.",
    icon: "cloud",
  },
  {
    title: "AI-Assisted Engineering Workflows",
    description:
      "Cursor and LLM tools for faster debugging and implementation, with the same review and test bar as hand-written code.",
    icon: "sparkles",
  },
  {
    title: "Technical Leadership",
    description:
      "Technical leadership on feature delivery: scoping, code review, mentoring, and coordinating with QA and support.",
    icon: "users",
  },
];

export const projects: Project[] = [
  {
    slug: "professional-healthcare-platform-work",
    title: "Internal Healthcare Platform",
    subtitle: "Swing Therapeutics | Internal Web & Operations Tooling",
    organization: "Swing Therapeutics",
    roleLabel: "Lead Software Engineer",
    category: "professional",
    categoryLabel: "Professional Work",
    abstractVisual: "internal",
    description:
      "Internal web application and operations tooling for clinician and operations workflows — React and TypeScript surfaces, API integration, and platform ownership focused on reliability and maintainability.",
    seoDescription:
      "Internal healthcare web platform and operations tooling with React, TypeScript, and production release practices.",
    tags: ["React", "TypeScript", "Next.js", "APIs", "Internal Tools", "CI/CD"],
    sections: [
      {
        title: "Overview",
        content:
          "At Swing Therapeutics, I contributed to an internal healthcare web platform used by clinicians and operations teams. This work focused on internal tooling, workflow reliability, and maintainable product surfaces — distinct from the mobile app, data pipeline, and serverless integration platforms covered in separate case studies.",
      },
      {
        title: "My Contribution",
        content: [
          "Helped develop React and TypeScript web surfaces for internal clinician and operations workflows",
          "Worked on API integration, loading and error states, and maintainable component patterns",
          "Contributed to release reliability, code review, and engineering standards for internal tooling",
          "Collaborated with product, QA, support, and internal stakeholders on delivery priorities",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Internal web application (React / TypeScript)",
          "→ API integration layer",
          "→ Backend services and operational data",
          "→ Release and review workflows",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Building clear internal workflows without over-coupling UI to backend shape",
          "Keeping loading, error, and empty states predictable for daily operational use",
          "Balancing delivery speed with maintainability across a shared codebase",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Internal healthcare tooling requires careful handling of access, clear operational states, and conservative public documentation. Details that could expose private workflows, identifiers, or clinical content are omitted from this portfolio.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Supported reliable internal tooling used in day-to-day operations",
          "Improved consistency of frontend patterns for loading and error handling",
          "Strengthened collaboration across product, QA, and support on release readiness",
        ],
      },
      {
        title: "Technologies",
        content: [
          "React and TypeScript for internal web surfaces",
          "API integration and production release practices",
          "CI/CD and code-review workflows for maintainable delivery",
        ],
      },
    ],
  },
  {
    slug: "healthcare-mobile-application",
    title: "Healthcare Mobile Application",
    subtitle: "Swing Therapeutics | Mobile Engineering / Digital Health",
    organization: "Swing Therapeutics",
    roleLabel: "Lead Software Engineer / Primary Contributor",
    category: "professional",
    categoryLabel: "Mobile Engineering",
    abstractVisual: "mobile",
    description:
      "Contributed as a primary engineer and technical lead on a production React Native and Expo healthcare application with Firebase-backed data, multi-environment release automation, secure authentication, and flexible content delivery.",
    seoDescription:
      "Cross-platform healthcare mobile engineering with React Native, Expo, Firebase, EAS, secure authentication, and multi-environment delivery.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
      "MobX State Tree",
      "EAS Build",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "A production React Native and Expo healthcare mobile application for iOS and Android. The app used Firebase-backed user data, secure authentication, feature-flagged delivery, multi-environment release pipelines, localization, and a flexible content-provider architecture. This case study stays NDA-safe and omits product-specific workflows, clinical content, and private identifiers.",
      },
      {
        title: "My Contribution",
        content: [
          "Contributed as a primary engineer and technical lead on a TypeScript React Native and Expo application shipped to iOS and Android",
          "Helped build multi-brand, multi-locale, and multi-environment configuration using Expo, EAS Build, and automated release workflows",
          "Worked on Firebase-backed authentication, user progress, notifications, storage, analytics, and crash reporting",
          "Helped design a content-provider abstraction that supported Firestore and headless CMS content without tightly coupling the UI to one backend",
          "Contributed to authentication migration, localization, feature flags, notifications, and automated testing with Jest, Maestro, and device-lab tooling",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Authentication stack and tab-based authenticated experience",
          "→ MobX State Tree for long-lived client state",
          "→ Firebase for auth, progress, preferences, and application data",
          "→ Content-provider abstraction (Firestore or headless CMS)",
          "→ Feature flags for controlled delivery",
          "→ Expo / EAS for brand, locale, environment, builds, and submissions",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Multi-brand and multi-environment mobile releases",
          "Firebase-heavy native integration through Expo config plugins",
          "Authentication and identity migration",
          "Firestore and CMS content abstraction without UI coupling",
          "Cross-platform notification handling, localization, and release automation",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Mobile healthcare clients require careful authentication, secure configuration, and conservative handling of user data. Secrets and environment configuration were managed outside the client binary. This portfolio does not include screenshots, clinical content, private schemas, or patient data.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Supported reliable cross-platform releases",
          "Reduced coupling between content delivery and UI",
          "Improved repeatability of multi-environment builds",
          "Strengthened authentication, notifications, and localization workflows",
        ],
      },
      {
        title: "Technologies",
        content: [
          "React Native, Expo, TypeScript, MobX State Tree, React Navigation",
          "Firebase Auth, Firestore, Storage, Cloud Messaging, Crashlytics, Analytics",
          "Axios, Flagsmith, Sanity CMS, Iterable, Mixpanel",
          "Jest, Maestro, GitHub Actions, AWS Secrets Manager, i18n, EAS Build",
        ],
      },
    ],
  },
  {
    slug: "healthcare-data-etl-platform",
    title: "Healthcare Data & ETL Platform",
    subtitle: "Swing Therapeutics | Data Engineering / Cloud Infrastructure",
    organization: "Swing Therapeutics",
    roleLabel: "Lead Software Engineer / Primary Contributor",
    category: "professional",
    categoryLabel: "Data Engineering",
    abstractVisual: "etl",
    description:
      "Built and operated a Python-based batch ETL platform that transformed versioned JSON exports into structured MySQL staging and analytical warehouse datasets across AWS Lambda and ECS Fargate.",
    seoDescription:
      "Python and MySQL batch data platform using AWS Lambda, ECS Fargate, S3, Docker, and idempotent warehouse transformations.",
    tags: ["Python", "MySQL", "AWS Lambda", "ECS Fargate", "Amazon S3", "Docker"],
    sections: [
      {
        title: "Overview",
        content:
          "A two-stage Python batch ETL platform that loads versioned JSON exports from object storage into relational staging schemas, then transforms the data into an analytical MySQL warehouse. The same core logic could run through local tooling, AWS Lambda, or an ECS Fargate container.",
      },
      {
        title: "My Contribution",
        content: [
          "Operated and extended a two-stage ETL process that converted nested JSON exports into relational staging schemas and warehouse-ready datasets",
          "Implemented and maintained idempotent loading patterns using upserts, duplicate guards, integrity filters, and transactional commit/rollback behavior",
          "Hardened ingestion for malformed and inconsistent JSON while supporting schema evolution and versioned staging databases",
          "Packaged the pipeline for both AWS Lambda and ECS Fargate using Serverless Framework, Docker, ECR, and S3",
          "Extended warehouse transformation logic, backups, indexes, and support for an additional product-data track",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Versioned JSON exports in object storage (S3)",
          "→ Stage-one inspection and relational staging load",
          "→ Ordered stage-two SQL transforms and upserts",
          "→ Analytical MySQL warehouse with views and integrity filters",
          "→ Runtime options: local CLI, AWS Lambda, or ECS Fargate",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Flattening nested JSON into relational schemas under schema drift",
          "Idempotent warehouse loading with duplicate and orphan prevention",
          "Long-running jobs that exceed Lambda-friendly execution patterns",
          "Malformed source data and operational backups / staging retention",
          "Deploying the same pipeline across Lambda and container runtimes",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Batch healthcare data pipelines require careful access control, durable logging, and conservative public documentation. This portfolio omits real schemas, bucket names, account identifiers, clinical field names, and throughput metrics.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Improved repeatability and resilience of batch warehouse loads",
          "Supported idempotent transformation of evolving JSON data",
          "Enabled the same pipeline to run in serverless and container environments",
          "Improved maintainability of staging and warehouse transformations",
        ],
      },
      {
        title: "Technologies",
        content: [
          "Python, Docker, boto3, PyMySQL, mysql-connector-python, python-dotenv",
          "MySQL, Amazon RDS, Amazon S3, Amazon ECR",
          "AWS Lambda, ECS Fargate, Serverless Framework, CloudWatch Logs",
        ],
      },
    ],
  },
  {
    slug: "serverless-healthcare-integration-platform",
    title: "Serverless Healthcare Integration Platform",
    subtitle: "Swing Therapeutics | Backend Engineering / Cloud Architecture",
    organization: "Swing Therapeutics",
    roleLabel: "Lead Software Engineer / Primary Contributor",
    category: "professional",
    categoryLabel: "Backend Engineering",
    abstractVisual: "api",
    description:
      "Built and evolved a NestJS serverless backend that connected healthcare and operational systems, exposed secure REST APIs, ran scheduled jobs, and executed configurable asynchronous workflows on AWS.",
    seoDescription:
      "NestJS and TypeScript serverless healthcare integration platform using AWS Lambda, API Gateway, SQS, MySQL, Firestore, and managed cloud services.",
    tags: [
      "NestJS",
      "TypeScript",
      "AWS Lambda",
      "API Gateway",
      "SQS",
      "MySQL",
      "Firebase",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "A serverless integration platform with scheduled jobs and asynchronous workflow execution. A modular NestJS application ran on AWS Lambda behind API Gateway, exposed REST APIs, and integrated identity, scheduling, messaging, payments, support, and clinical platforms. GraphQL was used as a typed outbound client to an external clinical system — the public application API remained REST.",
      },
      {
        title: "My Contribution",
        content: [
          "Designed and extended a configurable workflow engine with Firestore-backed definitions, SQS workers, retries, cancellation, and execution tracking",
          "Delivered guarded internal REST APIs over MySQL with filtering, pagination, caching, and operational reporting capabilities",
          "Integrated identity, messaging, scheduling, payments, support, and analytics systems through modular NestJS services",
          "Expanded typed GraphQL client operations against an external clinical platform while keeping the application’s public API REST-based",
          "Operated multi-stage Serverless Framework deployments with SSM and Secrets-managed configuration and GitHub Actions CI/CD",
          "Implemented scheduled Lambda jobs for data synchronization, reminders, operational processing, and health checks",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "API Gateway → NestJS on AWS Lambda (REST APIs)",
          "→ MySQL and Firestore persistence",
          "→ S3 for files and exports; Valkey/Redis for selected cached reads",
          "→ SQS worker Lambda for asynchronous workflows",
          "→ Scheduled Lambda jobs for sync and operational processing",
          "→ Outbound GraphQL client to an external clinical system",
          "→ SSM / Secrets Manager config via Serverless Framework and GitHub Actions",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Integrating many external systems behind one backend",
          "Separating synchronous API work from asynchronous workflows with retries, cancellation, and DLQ behavior",
          "Mixed Firestore and MySQL persistence with clear ownership boundaries",
          "Typed outbound GraphQL integration without changing the public REST contract",
          "Multi-stage deployment configuration, caching, and operational access controls",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Integration backends in healthcare environments need careful secret management, controlled access, and clear separation between request/response APIs and longer-running jobs. This portfolio omits partner names, queue or bucket identifiers, VPC details, patient payloads, and unsupported scale or latency claims.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Centralized integration logic across external healthcare and operational systems",
          "Moved long-running automation out of synchronous API requests",
          "Improved operational visibility through tracked workflow executions and logs",
          "Supported repeatable multi-stage deployments",
        ],
      },
      {
        title: "Technologies",
        content: [
          "NestJS, TypeScript, REST, Serverless Framework, Jest, GitHub Actions",
          "AWS Lambda, API Gateway, SQS, SNS, S3, ElastiCache Valkey/Redis, SES, CloudWatch, VPC",
          "MySQL, Prisma, TypeORM, Firebase/Firestore, Auth0, Flagsmith",
          "SSM Parameter Store, Secrets Manager, outbound GraphQL client",
        ],
      },
    ],
  },
  {
    slug: "recipepilot-ai",
    title: "RecipePilot AI",
    subtitle: "Full-Stack AI Cooking Assistant",
    category: "public",
    categoryLabel: "AI Engineering",
    featured: true,
    description:
      "A production-deployed AI cooking assistant built with Next.js, FastAPI, LangGraph, OpenAI, and PostgreSQL. It generates validated recipes, timelines, substitutions, shopping lists, safety guidance, and family-friendly adaptations while tracking latency, tokens, failures, and estimated cost.",
    tags: [
      "AI Engineering",
      "LangGraph",
      "OpenAI",
      "Next.js",
      "FastAPI",
      "TypeScript",
      "Python",
      "PostgreSQL",
    ],
    liveUrl: "https://recipe-pilot-ai.vercel.app/",
    githubUrl: "https://github.com/rajeevgade/recipe-pilot-ai",
    mediaPlaceholders: [
      {
        id: "recipepilot-hero",
        label: "Product hero",
        alt: "Placeholder for RecipePilot AI product hero screenshot",
      },
      {
        id: "recipepilot-form",
        label: "Constraint form",
        alt: "Placeholder for RecipePilot AI ingredient and constraint form",
      },
      {
        id: "recipepilot-result",
        label: "Recipe result",
        alt: "Placeholder for RecipePilot AI structured recipe result page",
      },
      {
        id: "recipepilot-timeline",
        label: "Cooking timeline",
        alt: "Placeholder for RecipePilot AI cooking timeline view",
      },
      {
        id: "recipepilot-architecture",
        label: "Architecture diagram",
        alt: "Placeholder for RecipePilot AI system architecture screenshot",
      },
      {
        id: "recipepilot-observability",
        label: "Observability",
        alt: "Placeholder for RecipePilot AI agent-run observability view",
      },
    ],
    sections: [
      {
        title: "Overview",
        content:
          "RecipePilot AI is a full-stack AI product that turns available ingredients, dietary preferences, allergies, cooking time, skill level, and family needs into a structured cooking plan — recipes, substitutions, timelines, shopping lists, nutrition and allergy notes, kid-friendly adjustments, storage guidance, and recovery tips. Users submit constraints through a Next.js interface; a FastAPI backend runs a LangGraph workflow, validates the result deterministically, persists it in PostgreSQL, and returns a refreshable recipe URL.",
      },
      {
        title: "Problem",
        content: [
          "People often know what ingredients they have, but still struggle to turn them into a realistic meal.",
          "Time limits, dietary preferences, allergies, cooking skill, and family needs make ad-hoc recipe search unreliable.",
          "A single unstructured LLM prompt can produce incomplete steps, ignore exclusions, or invent unsafe guidance without a validation layer.",
        ],
      },
      {
        title: "Solution",
        content:
          "RecipePilot AI converts structured cooking constraints into a complete plan through a multi-step LangGraph workflow: analyze the request, generate a core recipe, run deterministic validation, enrich with substitutions and guidance, compose a validated response, and persist the result. Invalid recipes are blocked from persistence. Per-node observability tracks latency, tokens, model selection, failures, prompt versions, and estimated cost without blocking generation when telemetry fails.",
      },
      {
        title: "Product Capabilities",
        content: [
          "Recipe overview with servings, timing, and skill-level fit",
          "Structured ingredients and cooking steps",
          "Ingredient substitutions",
          "Cooking timeline",
          "Shopping list",
          "Nutrition and allergy notes",
          "Kid-friendly adjustments",
          "Storage and leftover recommendations",
          "“What can go wrong” recovery guidance",
          "Dedicated, refreshable recipe result URLs",
        ],
      },
      {
        title: "Architecture",
        variant: "architecture",
        content: [
          "User → Next.js frontend (Vercel)",
          "→ FastAPI API (Railway)",
          "→ LangGraph recipe workflow",
          "→ OpenAI structured generation",
          "→ Deterministic validation",
          "→ PostgreSQL on Neon (generated_recipes + agent_runs)",
          "→ Refreshable recipe result page",
        ],
      },
      {
        title: "AI Workflow",
        variant: "workflow",
        content: [
          "Analyze Request — Python",
          "Generate Core Recipe — LLM",
          "Deterministic Validation — Python",
          "Enrich Recipe — LLM",
          "Compose Validated Response — Python",
          "Validation failure path — blocks invalid recipes from persistence",
        ],
      },
      {
        title: "Engineering Decisions",
        content: [
          "Why LangGraph: multi-step orchestration with explicit stages beats one unstructured prompt for reliability and observability",
          "Why structured outputs: Pydantic schemas keep a predictable API contract between the workflow and the frontend",
          "Why deterministic validation: servings, timing, exclusions, allergies, steps, and timeline references are checked in Python before persistence",
          "Why PostgreSQL JSONB: nested recipe results store cleanly without over-normalizing every enrichment field",
          "Why separate agent-run transactions: telemetry failures must not block recipe generation",
          "Why task-specific model routing: different nodes can use different models based on latency, tokens, and estimated cost",
        ],
      },
      {
        title: "Observability",
        content: [
          "Each LLM node can record model, prompt version, latency, input/output/total tokens, estimated cost, and success or failure",
          "agent_runs stores per-node telemetry independently from generated_recipes",
          "Telemetry is isolated so observability issues do not fail the user-facing recipe path",
          "Production metrics will be populated from agent_runs — no fabricated numbers are shown here",
        ],
      },
      {
        title: "Performance",
        variant: "metrics",
        content: [
          "Average generation latency: TBD",
          "P95 generation latency: TBD",
          "LLM calls per recipe: 2 (generate_recipe, enrich_recipe)",
          "Average tokens per recipe: TBD",
          "Estimated cost per recipe: TBD",
          "Generation success rate: TBD",
          "Note: TBD values will be filled from production agent_runs data",
        ],
      },
      {
        title: "Challenges and Tradeoffs",
        content: [
          "Balancing output quality with latency across multi-step LLM calls",
          "Handling structured-output failures without degrading the API contract",
          "Enforcing allergy and exclusion rules deterministically after generation",
          "Persisting nested recipe results in a queryable, maintainable shape",
          "Isolating telemetry so observability never blocks core generation",
          "Deploying and operating frontend, backend, database, and LLM services separately",
        ],
      },
      {
        title: "Testing",
        content: [
          "Schema validation for structured recipe and request contracts",
          "LangGraph node behavior and workflow routing",
          "Provider failure handling",
          "Persistence of validated recipes",
          "Frontend API loading, error, and success states",
          "Refreshable recipe result pages",
          "API pytest suite with mocked LLM calls (no live OpenAI in CI)",
        ],
      },
      {
        title: "Future Roadmap",
        content: [
          "Planned: curated cooking-knowledge RAG using pgvector",
          "Planned: RAG evaluation suite",
          "Planned: streaming workflow progress to the UI",
          "Planned: user accounts and saved preferences",
          "Planned: personal recipe uploads",
          "Planned: pantry tracking",
          "Planned: meal planning",
        ],
      },
      {
        title: "Skills Demonstrated",
        content: [
          "Full-stack architecture",
          "AI workflow orchestration",
          "LLM structured outputs",
          "Model routing",
          "Prompt engineering",
          "API design",
          "Database design",
          "Observability",
          "Cost optimization",
          "Testing",
          "Cloud deployment",
        ],
      },
      {
        title: "Screenshots",
        variant: "media",
        content: [
          "recipepilot-hero — Product hero (placeholder)",
          "recipepilot-form — Constraint form (placeholder)",
          "recipepilot-result — Recipe result (placeholder)",
          "recipepilot-timeline — Cooking timeline (placeholder)",
          "recipepilot-architecture — Architecture diagram (placeholder)",
          "recipepilot-observability — Observability (placeholder)",
        ],
      },
      {
        title: "Technology Stack",
        content: [
          "Frontend: Next.js, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod",
          "Backend: Python, FastAPI, Pydantic, SQLAlchemy, Alembic",
          "AI: LangGraph, OpenAI, structured LLM outputs, task-based model routing, deterministic validation",
          "Data and infrastructure: PostgreSQL, JSONB, Neon, Railway, Vercel",
        ],
      },
    ],
  },
  {
    slug: "vue-360-product-viewer",
    title: "Vue 360 Product Viewer",
    category: "public",
    categoryLabel: "Public Project",
    description:
      "Open-source Vue component for 360° product rotation — drag-to-scrub image sequences, touch support, and a configurable embed API.",
    tags: [
      "Vue",
      "JavaScript",
      "Interactive UI",
      "Product Viewer",
      "Vercel",
      "Open Source",
    ],
    liveUrl: "https://vue-360.vercel.app/",
    githubUrl: "https://github.com/rajeevgade",
    sections: [
      {
        title: "Overview",
        content:
          "A lightweight 360-degree product viewer built with Vue. Drag horizontally to scrub through an image sequence — useful for e-commerce product pages where a single photo isn't enough. Open source, with a live demo on Vercel.",
      },
      {
        title: "Problem",
        content:
          "Most product pages show one static image. 360 viewers that exist are often heavy, hard to embed, or janky on mobile. I wanted a small component with smooth scrubbing, touch support, and a simple API for dropping into a page.",
      },
      {
        title: "Technical Approach",
        content: [
          "Preload image sequences on mount so frame changes don't hit the network during drag",
          "Map horizontal drag delta to frame index, clamped to sequence bounds — mouse and touch use the same code path",
          "Throttle frame updates to animation frames to avoid repainting faster than the display can show",
          "Expose props for image URLs, sensitivity, and container sizing so consumers don't fork the component",
        ],
      },
      {
        title: "Features",
        content: [
          "Drag and touch scrubbing through image sequences",
          "Configurable rotation sensitivity and image set",
          "Responsive container that scales with its parent",
          "No external runtime dependencies beyond Vue",
          "Live demo deployed on Vercel",
        ],
      },
      {
        title: "Tech Stack",
        content: [
          "Vue 3 component with a props-based public API",
          "Vanilla JavaScript for drag math and frame indexing",
          "CSS for layout and touch-action handling",
          "Vercel for static demo hosting",
        ],
      },
      {
        title: "Demo",
        content:
          "Live at vue-360.vercel.app. The demo uses a sample product sequence — drag to rotate and verify frame transitions stay smooth on both desktop and mobile.",
      },
    ],
  },
  {
    slug: "everest-packers-website",
    title: "Everest Packers Website",
    category: "client",
    categoryLabel: "Client / Business Website",
    description:
      "End-to-end client delivery for a moving company website — service pages, inquiry flow, mobile-first layout, and production deployment.",
    tags: ["Next.js", "Responsive Design", "SEO", "Lead Generation"],
    liveUrl: "https://EverestPackers.com",
    sections: [
      {
        title: "Overview",
        content:
          "Everest Packers needed a web presence that explains their moving services and captures quote requests. I owned the project from structure through deployment — not a template swap, but a site built around how customers actually search for and evaluate movers.",
      },
      {
        title: "Business Goal",
        content: [
          "Show up credibly in local search — most traffic would be mobile, often urgent",
          "Make service areas and offerings scannable without making visitors hunt through pages",
          "Convert visits into inquiries with a low-friction contact path",
          "Look professional enough to compete with larger moving companies online",
        ],
      },
      {
        title: "My Role",
        content: [
          "Owned design and development — information architecture, page layout, and implementation",
          "Structured service content for clarity and local SEO (service names, areas covered, clear headings)",
          "Built and deployed the production site; handled launch and post-launch fixes",
          "Worked directly with the business owner on content priorities and iteration",
        ],
      },
      {
        title: "Features",
        content: [
          "Dedicated service pages with coverage area and offering details",
          "Contact and quote request flow reachable from every page",
          "Mobile-first responsive layout — primary breakpoint targets phone users",
          "Page metadata and semantic structure for search indexing",
          "Fast load times on static pages with no unnecessary client-side weight",
        ],
      },
      {
        title: "Tech Stack",
        content: [
          "Next.js for static pages and routing",
          "Tailwind CSS for responsive layout",
          "Form-based inquiry flow",
          "Vercel deployment with production domain configuration",
        ],
      },
      {
        title: "Outcome",
        content:
          "Launched a production site the business uses as its primary online presence. Service pages rank for local moving queries, and the inquiry flow generates quote requests without requiring phone calls. Owner feedback was that customers mention finding them through the site — the main measure of success for a local services business.",
      },
    ],
  },
  {
    slug: "diehl-family-dental-website",
    title: "Diehl Family Dental Website",
    category: "client",
    categoryLabel: "Client Website",
    description:
      "Healthcare client website for a dental clinic — service information, appointment context, accessible layout, and responsive design.",
    tags: ["Healthcare Website", "Responsive Design", "UX", "Accessibility"],
    liveUrl: "https://diehlfamilydental.com",
    sections: [
      {
        title: "Overview",
        content:
          "Diehl Family Dental needed a site that answers patient questions before they call — services offered, location, hours, and how to get in touch. Healthcare sites need to feel trustworthy and be easy to read on a phone; that was the design constraint from the start.",
      },
      {
        title: "Business Goal",
        content: [
          "Give patients enough information to decide whether to book — services, insurance context, location",
          "Reduce front-desk calls for questions the site can answer",
          "Present the practice professionally; dental patients judge credibility quickly from the website",
          "Work well on mobile — most local healthcare searches happen on phones",
        ],
      },
      {
        title: "My Role",
        content: [
          "Owned design, content structure, and development",
          "Organized service information so patients can find procedure details without deep navigation",
          "Implemented responsive layout with readable typography and clear visual hierarchy",
          "Deployed and handed off a site the clinic staff can point patients to",
        ],
      },
      {
        title: "Features",
        content: [
          "Service pages describing procedures and what patients should expect",
          "Prominent contact information, location, and hours on every page",
          "Clean layout with healthcare-appropriate tone — no clutter, no aggressive marketing patterns",
          "Semantic HTML and readable contrast for accessibility",
          "Responsive design tested on common mobile screen sizes",
        ],
      },
      {
        title: "Tech Stack",
        content: [
          "Next.js static pages",
          "Tailwind CSS with a restrained typographic scale",
          "Semantic HTML for screen readers and SEO",
          "Vercel hosting with custom domain",
        ],
      },
      {
        title: "Outcome",
        content:
          "Live site the clinic uses as its patient-facing web presence. Staff report patients reference the site when calling to ask about services. Same principles as larger platform work: clarity, trust, and a mobile experience that actually works.",
      },
    ],
  },
  {
    slug: "aninext-anime-discovery",
    title: "AniNext Anime Discovery Platform",
    category: "building",
    categoryLabel: "Currently Building",
    description:
      "Side project for anime discovery — search, wishlist, and streaming availability. Prototyping API integration and core UI before adding recommendations.",
    tags: [
      "Next.js",
      "TypeScript",
      "Anime APIs",
      "Wishlist",
      "Recommendations",
      "In Progress",
    ],
    sections: [
      {
        title: "Vision",
        content:
          "Help anime fans answer two questions: what should I watch next, and where can I watch it. Wishlist tracking and search come first. AI-assisted recommendations are a later layer on top of real catalog data, not a replacement for it.",
      },
      {
        title: "Problem",
        content: [
          "Catalogs are large and genre tags alone don't solve \"what next\" — especially after finishing a series",
          "Streaming availability changes by region and platform; fans check multiple sources manually",
          "I want to build something I'd use myself, which keeps scope honest",
        ],
      },
      {
        title: "Planned Features",
        content: [
          "Search and browse powered by a public anime metadata API",
          "Personal wishlist and watched list with basic filtering",
          "Where-to-watch links aggregated from API data where available",
          "AI-assisted recommendations based on watch history — later phase, after lists and search work",
        ],
      },
      {
        title: "Technical Approach",
        content: [
          "Next.js and TypeScript with server-side data fetching for catalog queries",
          "Third-party anime API for metadata — evaluating rate limits and data completeness before committing",
          "Database for user lists and preferences; API data cached to reduce external calls",
          "LLM integration scoped to recommendation prompts, not catalog storage — the API owns the data",
        ],
      },
      {
        title: "Current Status",
        content:
          "Prototyping. Exploring anime API options, sketching data models for wishlist/watchlist, and building a basic search UI. No production deployment yet.",
      },
      {
        title: "Next Steps",
        content: [
          "Lock API choice and build search + detail pages",
          "Add authenticated wishlist with persistent storage",
          "Ship a minimal deployed version for personal use and feedback",
          "Prototype recommendation prompts once there's enough watch history data to make them meaningful",
        ],
      },
    ],
  },
];

export const projectCategories = [
  { key: "professional" as const, label: "Professional Work" },
  { key: "public" as const, label: "Public / Client Projects" },
  { key: "client" as const, label: "Public / Client Projects" },
  { key: "building" as const, label: "Currently Building" },
];

export function getProjectsByCategory() {
  return {
    professional: projects.filter((p) => p.category === "professional"),
    publicAndClient: projects.filter(
      (p) => p.category === "public" || p.category === "client"
    ),
    building: projects.filter((p) => p.category === "building"),
  };
}
