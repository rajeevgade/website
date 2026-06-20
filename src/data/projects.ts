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
    title: "Professional Healthcare Platform Work",
    subtitle: "Swing Therapeutics | Full-Stack, Mobile, Cloud, Internal Tools",
    category: "professional",
    categoryLabel: "Professional Work",
    description:
      "Led engineering work across production mobile applications, internal web platforms, backend APIs, cloud/serverless services, and data workflows in a healthcare technology environment. Focused on improving developer experience, release reliability, operational tooling, and system maintainability while collaborating with product, QA, support, and internal stakeholders.",
    tags: [
      "React Native",
      "React",
      "TypeScript",
      "Node.js",
      "NestJS",
      "AWS",
      "Serverless",
      "CI/CD",
      "APIs",
      "Internal Tools",
      "Data Workflows",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "At Swing Therapeutics, I led engineering work across a production healthcare technology platform — spanning mobile applications, internal web tools, backend services, and cloud infrastructure. This page stays high-level; detailed implementation stories are better suited for interviews.",
      },
      {
        title: "Scope of Work",
        content: [
          "Improved mobile development and release workflows for production applications",
          "Built and maintained internal operational tools and web platforms",
          "Modernized backend services and API layers supporting product features",
          "Supported cloud-based data workflows and serverless infrastructure on AWS",
          "Contributed to CI/CD pipelines, environment management, and deployment reliability",
        ],
      },
      {
        title: "Technologies Used",
        content: [
          "React Native and React with TypeScript for mobile and web surfaces",
          "Node.js and NestJS for backend APIs and service layers",
          "AWS serverless services with Infrastructure as Code and CI/CD tooling",
          "REST APIs, authentication integrations, and third-party service connections",
          "Operational tooling for internal teams and engineering workflows",
        ],
      },
      {
        title: "Engineering Focus Areas",
        content: [
          "Developer experience — tooling and workflows that help the team ship with confidence",
          "Release reliability — consistent build, test, and deployment practices across environments",
          "System maintainability — code structure, review standards, and patterns that scale with the team",
          "Operational tooling — internal tools that reduce manual work and improve visibility",
          "Delivery speed — improving how quickly the team can move from implementation to production safely",
        ],
      },
      {
        title: "Collaboration",
        content: [
          "Collaborated with product, QA, support, and internal stakeholders on priorities and delivery",
          "Mentored engineers through code review, pairing, and technical guidance",
          "Coordinated release planning and production issue response across engineering and support",
          "Helped define engineering standards and architecture patterns adopted by the broader team",
        ],
      },
      {
        title: "What I Learned",
        content:
          "Working in a regulated healthcare environment reinforced that reliability, maintainability, and clear communication matter as much as feature delivery. Leading across mobile, web, backend, and infrastructure taught me how to balance short-term delivery with long-term system health — and how much delivery speed improves when operational tooling and release workflows are treated as first-class engineering work.",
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
