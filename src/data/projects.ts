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
    slug: "swingodon-clinician-dashboard",
    title: "Swingodon — Clinician Dashboard",
    category: "professional",
    categoryLabel: "Professional Work",
    description:
      "Owned frontend development for a clinician dashboard at Swing Therapeutics — patient context views, workflow panels, and API integrations used in daily clinical operations.",
    tags: [
      "Healthcare",
      "React",
      "TypeScript",
      "REST APIs",
      "Clinical Workflows",
      "Dashboard UX",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "Swingodon is the clinician-facing dashboard inside Swing Therapeutics' product. Clinicians use it to review patient-related information and move through clinical workflows. I owned the frontend for the dashboard panels — not the full platform, but the surfaces clinicians interact with most.",
      },
      {
        title: "Problem",
        content: [
          "Clinicians were pulling patient context from scattered views, adding steps to routine workflows.",
          "In healthcare UI, ambiguous loading states and silent API failures create real operational risk — clinicians need to know whether data is current, loading, or unavailable.",
          "New dashboard work had to fit existing product patterns and integrate with backend APIs already serving clinical data.",
        ],
      },
      {
        title: "My Role",
        content: [
          "Owned frontend development for dashboard panels: component structure, data fetching, and clinician-facing UX.",
          "Integrated REST APIs for patient and workflow data; coordinated contract questions with backend engineers when responses didn't match UI needs.",
          "Reviewed PRs from other frontend engineers and set patterns for loading, error, and empty states across dashboard features.",
          "Worked with QA on regression paths for clinical workflows and with support on production issues tied to dashboard behavior.",
        ],
      },
      {
        title: "Tech Stack",
        content: [
          "React and TypeScript in an existing healthcare product codebase",
          "REST API integration with async data fetching and explicit UI states",
          "Shared component patterns for tables, detail panels, and workflow actions",
          "Feature delivery through our standard PR review, QA, and release process",
        ],
      },
      {
        title: "What I Built",
        content: [
          "Patient context panels consolidating information clinicians previously accessed across multiple views",
          "Workflow management interfaces with clear state for in-progress, completed, and blocked actions",
          "Consistent loading, error, and empty-state handling so API failures are visible rather than silent",
          "Reusable data-display components tuned for clinical readability — dense information without visual noise",
        ],
      },
      {
        title: "Technical Challenges",
        content: [
          "Mapping irregular API response shapes to UI models without pushing complexity into every component",
          "Keeping async UI predictable when multiple endpoints load in parallel — avoiding layout shift and stale data flashes",
          "Balancing information density with scanability; clinicians need detail fast, not decoration",
          "Extending existing design patterns rather than introducing one-off solutions that would be hard for the team to maintain",
        ],
      },
      {
        title: "Impact",
        content:
          "Shipped dashboard features that clinicians use in regular workflow. Reduced the number of views needed to get patient context, and established frontend patterns for async data handling that other engineers adopted. Support tickets related to \"data not showing\" decreased after explicit error states went in — I don't have a precise metric, but QA and support both flagged it as an improvement.",
      },
    ],
  },
  {
    slug: "serverless-infrastructure-iac",
    title: "Serverless Infrastructure & IaC",
    category: "professional",
    categoryLabel: "Professional Work",
    description:
      "Owned AWS serverless infrastructure for application APIs — Serverless Framework IaC, environment management, CI/CD integration, and production support.",
    tags: [
      "AWS",
      "Serverless Framework",
      "Infrastructure as Code",
      "CI/CD",
      "Lambda",
      "API Gateway",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "Maintained the AWS serverless layer behind our application services: Lambda functions, API Gateway routes, environment configuration, and deployment workflows. This is cloud/serverless and Infrastructure as Code work — not Kubernetes or container orchestration.",
      },
      {
        title: "Architecture",
        content: [
          "Lambda functions behind API Gateway for application and integration endpoints",
          "Serverless Framework for IaC — service definitions, IAM roles, and environment-specific config in version control",
          "Separate dev, staging, and production environments with isolated configuration and secrets",
          "CI/CD pipeline deploying infrastructure changes alongside application code",
          "CloudWatch logs as the primary tool for production debugging",
        ],
      },
      {
        title: "My Role",
        content: [
          "Owned Serverless Framework service definitions and kept them aligned with application needs",
          "Managed environment configuration — stage variables, secrets, and deployment targets",
          "Supported production incidents: log analysis, identifying failing handlers, coordinating fixes with application engineers",
          "Reviewed infrastructure changes in PRs the same way as application code",
        ],
      },
      {
        title: "Tech Stack",
        content: [
          "AWS Lambda, API Gateway, IAM, CloudWatch",
          "Serverless Framework for Infrastructure as Code",
          "Node.js Lambda handlers",
          "CI/CD integration for automated stage deployments",
          "Environment and secrets management per stage",
        ],
      },
      {
        title: "Key Decisions",
        content: [
          "Stayed on serverless rather than introducing Kubernetes — our traffic patterns and team size didn't justify the operational overhead of container orchestration",
          "Kept all infrastructure in Serverless Framework YAML reviewed in PRs, not configured manually in the AWS console",
          "Matched environment structure across stages so staging failures surfaced before production",
          "Structured logging in handlers to make CloudWatch searches useful during incidents — request ID, stage, and error context in every failure path",
        ],
      },
      {
        title: "Reliability & Maintainability",
        content: [
          "Infrastructure changes deployed through the same pipeline as application code — no manual console edits for routine updates",
          "Documented deployment steps and common failure modes so other engineers could run releases without a single point of failure",
          "Regular review of IAM permissions and stale resources to keep the stack understandable as it grew",
          "Post-incident follow-up on logging gaps — if debugging was slow, we added the log lines that would have helped",
        ],
      },
      {
        title: "Impact",
        content:
          "Gave the team repeatable, reviewable deployments across environments. Manual configuration mistakes in releases dropped once IaC became the only path. Production debugging got faster as logging conventions improved — engineers could trace a failing request without needing me in every incident.",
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
    slug: "recipe-app",
    title: "Recipe App",
    category: "building",
    categoryLabel: "Currently Building",
    description:
      "Personal full-stack project for saving recipes and planning meals. Core CRUD in progress; AI-assisted search planned for a later phase.",
    tags: ["Next.js", "TypeScript", "Full-Stack", "Meal Planning", "In Progress"],
    sections: [
      {
        title: "Vision",
        content:
          "A recipe app I actually want to use: save recipes from URLs or manual entry, tag and search them, plan a week of meals. AI-assisted search is a later addition — useful for discovery, but not the foundation.",
      },
      {
        title: "Planned Features",
        content: [
          "Recipe CRUD with tags, categories, and full-text search across saved items",
          "Weekly meal plan view pulling from the saved recipe library",
          "URL import parsing recipe title, ingredients, and steps where possible",
          "AI-assisted search and suggestions — scoped to later, after core data model is solid",
        ],
      },
      {
        title: "Tech Stack",
        content: [
          "Next.js and TypeScript — App Router, server actions for data mutations",
          "PostgreSQL for recipe and meal plan data",
          "Auth for personal account scoping",
          "LLM API integration planned for search — not started yet",
        ],
      },
      {
        title: "Current Status",
        content:
          "Early build. Data models and basic recipe save/list are in progress. Deliberately holding off on AI features until the core save-search-plan loop works reliably.",
      },
      {
        title: "Next Steps",
        content: [
          "Finish recipe CRUD and tagging",
          "Add meal plan view with drag-to-assign from saved recipes",
          "Prototype URL import with graceful fallback for unsupported sites",
          "Evaluate AI search once the non-AI path is useful on its own",
        ],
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
