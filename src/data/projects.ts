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
    slug: "internal-healthcare-operations-platform",
    title: "Internal Healthcare Operations Platform",
    subtitle: "Swing Therapeutics | Internal Tools / Healthcare Operations",
    organization: "Swing Therapeutics",
    roleLabel: "Lead Software Engineer / Lead Hands-on Engineer",
    category: "professional",
    categoryLabel: "Internal Tools",
    abstractVisual: "internal",
    description:
      "Led hands-on development of a React, Next.js, and TypeScript internal healthcare operations platform supporting staff workflows, documentation, messaging, reporting, and visual workflow automation behind SSO and role-based access.",
    seoDescription:
      "React, Next.js, TypeScript, Firebase, RBAC, reporting, and React Flow automation for an internal healthcare operations platform.",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Vite",
      "Firebase",
      "React Flow",
      "TanStack Query",
      "Tailwind CSS",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "Modern React and Next.js web application engineering for an internal healthcare operations platform. The staff-facing application supported clinical and operations workflows spanning documentation, messaging, reporting, and visual workflow automation behind Google SSO and role-based access. Firestore backed console data directly, while healthcare-adjacent systems were reached through a separate API platform. The stack also included Vite for related frontend tooling. This case study is NDA-safe and omits private workflows, screenshots, and internal identifiers.",
      },
      {
        title: "My Contribution",
        content: [
          "Built and maintained complex React and Next.js web experiences for internal clinical and operations teams, including permission-aware workflows, reporting, messaging, and automation tooling",
          "Implemented Google SSO, allowlisted staff access, route-level authorization, and fine-grained RBAC",
          "Built a React Flow–based visual workflow builder that publishes graph definitions to an external execution platform",
          "Delivered reporting and export tooling with calculated fields, table filtering, and spreadsheet output",
          "Integrated external healthcare operations, messaging, support, and care-pathway systems through a centralized API client",
          "Supported multi-environment and multi-brand deployments through Firebase Hosting and configuration-driven navigation",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Staff authenticate with Google via Firebase Auth",
          "→ Allowlist, workspace access checks, and RBAC",
          "→ Permission-aware navigation into operational modules",
          "→ Firestore for console application data",
          "→ TanStack Query for server-state and reporting data",
          "→ Centralized API client to healthcare-adjacent systems",
          "→ React Flow builder publishes graphs to an external execution platform",
          "→ Reporting and spreadsheet exports",
          "→ Firebase Hosting for multi-environment deployments",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Large internal SPA surface with permission-aware navigation",
          "React Flow graph transformation and safe publication to an external execution system",
          "Multiple healthcare-adjacent integrations behind one API client layer",
          "Workspace and multi-brand configuration without fragmenting the codebase",
          "Reporting and export complexity with limited automated coverage",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Staff tooling required SSO, allowlisting, and RBAC before exposing operational modules. Secrets and environment configuration stayed outside the client bundle. This portfolio omits private workflows, screenshots, patient data, and internal resource names.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Centralized multiple internal workflows into one staff platform",
          "Improved consistency of permission-aware access",
          "Enabled visual configuration of internal automations",
          "Supported repeatable multi-environment deployments",
          "Gave operations teams consolidated reporting and export tools",
        ],
      },
      {
        title: "Technologies",
        content: [
          "React, Next.js, TypeScript, Vite, React Router, Tailwind CSS, TanStack Query, TanStack Table",
          "Firebase Auth, Firestore, Firebase Hosting",
          "React Flow, Radix UI, React Aria, React Hook Form, Zod, SheetJS, TipTap, Vitest",
          "Integrations: Google Identity, external healthcare operations API, EHR-adjacent integration, Iterable, Awell, Zendesk, Slack, Auth0 for consumer-user administration",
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
      "Contributed as a primary engineer and technical lead on a production React Native and Expo healthcare application with Firebase-backed data, secure authentication, configurable content delivery, and automated iOS and Android release workflows.",
    seoDescription:
      "Cross-platform healthcare mobile engineering with React Native, Expo, Firebase, secure authentication, and automated delivery.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
      "MobX State Tree",
      "EAS Build",
      "GitHub Actions",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "A production React Native and Expo healthcare mobile application for iOS and Android. The client used Firebase-backed data, secure authentication, configurable content delivery, localization, feature-flagged delivery, and automated release pipelines. This page stays NDA-safe and omits product-specific therapy content, private user content, and screenshots.",
      },
      {
        title: "My Contribution",
        content: [
          "Contributed as a primary engineer and technical lead on a TypeScript React Native and Expo application shipped to iOS and Android",
          "Helped build multi-brand, multi-locale, and multi-environment configuration across Expo and EAS",
          "Worked on Firebase-backed authentication, progress data, notifications, storage, analytics, and crash reporting",
          "Helped design a content-provider abstraction supporting Firestore and headless CMS content behind a shared interface",
          "Contributed to authentication migration, localization, feature flags, release automation, and automated mobile testing",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Authentication and tab-based authenticated experience",
          "→ MobX State Tree for long-lived client state",
          "→ Firebase for auth, progress, preferences, storage, messaging, and crash reporting",
          "→ Content-provider abstraction (Firestore or headless CMS)",
          "→ Feature flags for controlled delivery",
          "→ Expo / EAS and GitHub Actions for multi-environment builds and submissions",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Multi-brand and multi-environment mobile releases",
          "Firebase-heavy native integration through Expo config plugins",
          "Authentication and identity migration",
          "Firestore and CMS content abstraction without UI coupling",
          "Cross-platform notifications, localization, and release/testing automation",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Mobile healthcare clients require careful authentication, secure configuration, and conservative handling of user data. Secrets stayed outside the client binary. This portfolio does not include screenshots, clinical content, private schemas, or patient data.",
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
          "React Native, Expo, TypeScript, MobX State Tree, React Navigation, EAS Build, GitHub Actions",
          "Firebase Auth, Firestore, Storage, Cloud Messaging, Crashlytics",
          "Axios, Flagsmith, Sanity CMS, Iterable, Mixpanel, i18n",
          "Jest, Maestro, AWS Device Farm",
        ],
      },
    ],
  },
  {
    slug: "structured-content-platform",
    title: "Structured Content Platform & Publishing Pipeline",
    subtitle: "Swing Therapeutics | CMS Engineering / Content Infrastructure",
    organization: "Swing Therapeutics",
    roleLabel: "Lead Software Engineer / Primary Contributor",
    category: "professional",
    categoryLabel: "CMS Engineering",
    abstractVisual: "cms",
    description:
      "Designed and maintained a Sanity-based content platform and TypeScript publishing pipeline that enabled teams to author, validate, localize, migrate, and publish structured digital-health content into Firebase-backed mobile applications.",
    seoDescription:
      "Sanity Studio, TypeScript, GROQ, Firebase, bilingual content modeling, custom editorial tooling, and a safe CMS-to-mobile publishing pipeline.",
    tags: [
      "Sanity Studio",
      "TypeScript",
      "React",
      "GROQ",
      "Firebase",
      "Zod",
      "GitHub Actions",
    ],
    relatedProjects: [
      {
        label: "Healthcare Mobile Application",
        href: "/projects/healthcare-mobile-application",
      },
    ],
    sections: [
      {
        title: "Overview",
        content:
          "The platform provided a structured authoring environment for a digital-health mobile application. Editors managed hierarchical program content across development, QA, staging, and production workspaces using a shared Sanity Studio codebase. The content model supported English and Spanish, reusable content components, audio-enabled experiences, and custom editorial tooling. A separate TypeScript publishing pipeline extracted content from Sanity, transformed it into application-ready documents, migrated selected media assets, validated output, and published it into Firebase.",
      },
      {
        title: "My Contribution",
        content: [
          "Architected and maintained a multi-workspace Sanity Studio v3 platform with a structured content hierarchy spanning 30+ document types",
          "Implemented bilingual English and Spanish content modeling using document-level internationalization",
          "Built custom Studio tooling for inline audio preview, translation assistance, content search and replacement, and audio-production workflows",
          "Developed safe TypeScript migration utilities for cloning, deleting, searching, replacing, backing up, and synchronizing connected content trees",
          "Designed a Sanity-to-Firebase publishing pipeline with pure transformation layers, Zod validation, deterministic identifiers, batched Firestore upserts, dry-run support, and media migration",
          "Configured automated Sanity Studio deployment and isolated environment workflows using GitHub Actions and separate datasets",
        ],
      },
      {
        title: "Content Platform Architecture",
        content: [
          "One shared TypeScript Sanity Studio codebase across four managed workspaces: development, QA, staging, and production",
          "Structured hierarchical documents for programs, playlists, sessions, lessons, activities, journals, and reusable input components",
          "English and Spanish document-level localization with linked translation documents",
          "Custom desk structure that keeps low-level input types out of top-level navigation",
          "GROQ for content queries and relationship traversal",
          "Sanity transactions for safe bulk operations",
          "Sanity-hosted Studio deployment",
        ],
      },
      {
        title: "Custom Editorial Tooling",
        content: [
          "Audio tooling: inline preview, asset URL resolution, audio-production workflow integration, configurable voice metadata, and Portable Text-to-speech preparation",
          "Translation assistance: admin-restricted helper for English and Spanish document workflows",
          "Content operations: custom in-Studio find and replace, dry-run migration scripts, atomic deep clone, safe delete with reference checking and confirmation, plus dataset backup and synchronization",
        ],
      },
      {
        title: "Sanity-to-Firebase Publishing Pipeline",
        variant: "architecture",
        content: [
          "Sanity CMS authoring and export",
          "→ Resolve content relationships and references",
          "→ Transform CMS documents into mobile application shapes",
          "→ Normalize identifiers, timestamps, media paths, and rich text",
          "→ Validate output with Zod",
          "→ Migrate selected audio assets to Firebase Storage",
          "→ Publish documents to Cloud Firestore with merge-based batched upserts",
          "→ Operator dry runs and repeatable re-execution",
        ],
      },
      {
        title: "Publishing Pipeline Details",
        content: [
          "Primary supported approach: full snapshot synchronization from Sanity to Cloud Firestore and Firebase Storage",
          "Partial incremental update scaffolding exists for selected content types; major structural changes require a full sync",
          "Continuous hosted execution is not claimed by this portfolio — operators drive publishing with dry-run and re-run support",
        ],
      },
      {
        title: "Sync Reliability",
        content: [
          "Deterministic identifiers and stable ID mapping across cloned content",
          "Batched Firestore writes kept below platform limits",
          "Merge-based idempotent upserts and skip-existing media uploads",
          "Pure transformation functions separated from I/O",
          "Zod schema validation, dry-run modes, and offline snapshot processing",
          "Vitest coverage for transformation behavior",
          "Future improvements: deletion reconciliation, richer retry policies, CI for the syncer, and stronger observability",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Modeling a large interconnected content graph while keeping the editorial interface usable",
          "Maintaining stable runtime identifiers when CMS content was cloned or reorganized",
          "Transforming CMS-oriented schemas into application-specific Firestore documents",
          "Supporting bilingual content and linked translation documents",
          "Migrating and remapping media assets across storage systems while preventing schema and migration-script drift",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Editorial and publishing systems for digital-health content require careful environment isolation, validation before publish, and conservative public documentation. This portfolio omits project IDs, dataset names, media identifiers, clinical content, and private screenshots.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Established a structured source of truth for application content",
          "Reduced reliance on direct manual editing of runtime Firestore documents",
          "Created repeatable publishing and migration workflows",
          "Improved editorial safety through validation, dry runs, and atomic operations",
          "Enabled isolated content work across multiple environments",
          "Separated editorial authoring models from application runtime schemas",
          "Supported consistent bilingual content management",
        ],
      },
      {
        title: "Relationship to Other Projects",
        content: [
          "This project owns content authoring and publishing infrastructure",
          "The Healthcare Mobile Application consumes the published Firebase content and focuses on React Native, Expo, authentication, state, notifications, and release delivery",
          "Distinct from the Healthcare Data & ETL Platform, which handles batch operational data, Python transforms, and a MySQL analytical warehouse across serverless and container runtimes",
        ],
      },
      {
        title: "Technologies",
        content: [
          "Sanity Studio v3, Sanity Client, GROQ, Portable Text, document internationalization, Sanity transactions",
          "React, TypeScript, Node.js, Zod, Vitest, Express, Makefile / CLI tooling",
          "Firebase Admin, Cloud Firestore, Firebase Storage",
          "ElevenLabs for audio-production workflow integration",
          "GitHub Actions for Studio deployment and isolated environment workflows",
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
      "Built and operated a Python batch ETL platform that transformed versioned JSON exports into relational staging schemas and analytical MySQL warehouse datasets across AWS Lambda and ECS Fargate.",
    seoDescription:
      "Python and MySQL batch data platform using AWS Lambda, ECS Fargate, S3, Docker, and idempotent warehouse transformations.",
    tags: [
      "Python",
      "MySQL",
      "AWS Lambda",
      "ECS Fargate",
      "Amazon S3",
      "Docker",
      "Serverless Framework",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "A two-stage Python batch ETL platform that loads versioned JSON exports from object storage into relational staging schemas, then transforms the data into an analytical MySQL warehouse. The same core logic could run through local tooling, AWS Lambda, or an ECS Fargate container.",
      },
      {
        title: "My Contribution",
        content: [
          "Operated and extended a two-stage ETL pipeline that converted nested JSON exports into relational staging schemas and warehouse-ready datasets",
          "Implemented idempotent loading through upserts, duplicate guards, parent-child integrity checks, and transactional commit/rollback",
          "Hardened ingestion for malformed JSON and evolving source schemas",
          "Packaged the pipeline for both AWS Lambda and ECS Fargate using Serverless Framework, Docker, ECR, and S3",
          "Extended warehouse transforms, backups, indexes, staging retention, and support for an additional data track",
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
          "Batch healthcare data pipelines require careful access control, durable logging, and conservative public documentation. This portfolio omits real schemas, object-storage paths, account identifiers, clinical field names, and throughput metrics.",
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
          "Python, Docker, boto3, PyMySQL, mysql-connector-python",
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
      "NestJS and TypeScript REST backend using AWS Lambda, API Gateway, SQS, MySQL, Firestore, and managed cloud services.",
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
          "A NestJS serverless integration platform with scheduled jobs and asynchronous workflow execution. The service exposed secure REST APIs on AWS Lambda behind API Gateway, coordinated identity, messaging, scheduling, payments, support, and clinical systems, and moved longer-running automation to SQS workers. GraphQL was used only as a typed outbound client to an external clinical platform — the application’s public API remained REST.",
      },
      {
        title: "My Contribution",
        content: [
          "Designed and extended a configurable workflow engine with Firestore-backed definitions, SQS workers, retries, cancellation, and execution tracking",
          "Delivered guarded internal REST APIs over MySQL with filtering, pagination, caching, and reporting capabilities",
          "Integrated identity, messaging, scheduling, payments, support, and analytics platforms through modular NestJS services",
          "Expanded typed GraphQL client operations against an external clinical platform while keeping the application API REST-based",
          "Supported multi-stage Serverless Framework deployments with SSM and Secrets-managed configuration and GitHub Actions",
          "Implemented scheduled Lambda jobs for synchronization, reminders, processing, and operational health checks",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "API Gateway → NestJS on AWS Lambda (REST APIs)",
          "→ MySQL and Firestore persistence",
          "→ S3 for files and exports; ElastiCache Valkey for selected cached reads",
          "→ SQS worker Lambda for asynchronous workflows",
          "→ Scheduled Lambda jobs for sync and operational processing",
          "→ Outbound GraphQL client to an external clinical system",
          "→ SSM / Secrets Manager config via Serverless Framework and GitHub Actions",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Separating synchronous REST work from asynchronous SQS workflows with retries, cancellation, and DLQ behavior",
          "Mixed Firestore and MySQL persistence with clear ownership boundaries",
          "Typed outbound GraphQL integration without changing the public REST contract",
          "Multi-stage deployment configuration, caching, and operational access controls",
          "Keeping scheduled jobs and workflow execution observable without blocking API requests",
        ],
      },
      {
        title: "Reliability, Privacy, and Security Considerations",
        content:
          "Integration backends need careful secret management, controlled access, and clear separation between request/response APIs and longer-running jobs. This portfolio omits partner names, queue or bucket identifiers, VPC details, patient payloads, and unsupported scale or latency claims.",
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Centralized backend integration logic for healthcare and operational systems",
          "Moved long-running automation out of synchronous API requests",
          "Improved operational visibility through tracked workflow executions and logs",
          "Supported repeatable multi-stage deployments",
        ],
      },
      {
        title: "Technologies",
        content: [
          "NestJS, TypeScript, REST, Serverless Framework, Jest, GitHub Actions",
          "AWS Lambda, API Gateway, SQS, SNS, S3, ElastiCache Valkey, SES, CloudWatch, VPC",
          "MySQL, Prisma, TypeORM, Firebase/Firestore, Auth0, Flagsmith",
          "SSM Parameter Store, Secrets Manager, outbound GraphQL client",
        ],
      },
    ],
  },
  {
    slug: "cloud-native-iot-platform",
    title: "Cloud-Native IoT Monitoring & Automation Platform",
    subtitle: "Charter Communications | IoT / Full-Stack Engineering / Cloud Platform",
    organization: "Charter Communications",
    roleLabel: "Senior Software Engineer",
    category: "professional",
    categoryLabel: "IoT Engineering",
    abstractVisual: "iot",
    description:
      "Contributed across the frontend, workflow automation layer, backend services, and cloud infrastructure for an R&D IoT platform that brought together device telemetry, environmental data, robotics-related integrations, and third-party APIs.",
    seoDescription:
      "Full-stack IoT engineering with Vue.js, Node-RED, AWS Lambda, infrastructure as code, device telemetry, and external platform integrations.",
    tags: [
      "Vue.js",
      "JavaScript",
      "Node.js",
      "Node-RED",
      "AWS Lambda",
      "REST APIs",
      "Infrastructure as Code",
      "IoT Integrations",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "An R&D IoT monitoring and automation platform that connected device telemetry, environmental data, robotics-related integrations, and third-party APIs into a shared operational experience. Work spanned Vue.js dashboards, Node-RED workflow automation, Node.js and AWS Lambda backend services, and infrastructure-as-code for repeatable cloud environments.",
      },
      {
        title: "My Contribution",
        content: [
          "Built Vue.js dashboards for visualizing IoT telemetry, environmental indicators, device status, and integration data",
          "Developed Node-RED flows to connect devices, external APIs, event sources, and downstream automation actions",
          "Implemented backend services and AWS Lambda functions for data ingestion, transformation, orchestration, and API integration",
          "Contributed to infrastructure-as-code and cloud deployment workflows for repeatable R&D environments",
          "Integrated data from connected devices, environmental platforms, and external systems into a shared operational experience",
          "Worked in a fast-moving R&D environment where new integrations and prototypes were continuously evaluated and incorporated",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content:
          "The frontend presented normalized device and environmental data through Vue.js dashboards. Node-RED acted as an integration and workflow layer for connecting devices and third-party APIs, while AWS Lambda handled backend processing and cloud-side automation. Infrastructure was defined as code to support repeatable deployment of experimental and production-adjacent workloads.",
      },
      {
        title: "Engineering Challenges",
        content: [
          "Integrating inconsistent device and third-party API payloads",
          "Presenting telemetry clearly in dashboards",
          "Rapidly connecting new devices and services",
          "Separating visual workflow logic from backend processing",
          "Supporting experimentation without tightly coupling the platform",
          "Maintaining repeatable cloud environments",
        ],
      },
      {
        title: "Reliability and Confidentiality",
        content:
          "R&D IoT platforms combine heterogeneous device feeds and external APIs, so public documentation stays intentionally general. This portfolio omits internal product names, device identifiers, proprietary integration details, confidential visuals, and unsupported scale or uptime claims.",
      },
      {
        title: "Technologies",
        content: [
          "Vue.js, JavaScript, Node.js, REST APIs",
          "Node-RED for workflow and device/API integrations",
          "AWS Lambda for backend processing and cloud-side automation",
          "Infrastructure as Code for repeatable R&D cloud environments",
          "IoT integrations across devices, environmental platforms, and external systems",
        ],
      },
    ],
  },
  {
    slug: "composable-ecommerce-platform",
    title: "Composable eCommerce & Merchandising Platform",
    subtitle:
      "SpiritHub | Full-Stack Engineering / eCommerce / Platform Engineering",
    organization: "SpiritHub",
    roleLabel: "Full-Stack Developer",
    category: "professional",
    categoryLabel: "eCommerce Engineering",
    abstractVisual: "ecommerce",
    description:
      "Built full-stack capabilities across a consumer eCommerce storefront, GraphQL API, and internal operations dashboard, including a 0-to-1 configurable page system that enabled teams to manage product, landing, and promotional pages without engineering support.",
    seoDescription:
      "Full-stack eCommerce engineering across React, TypeScript, Express, GraphQL, AWS, internal operations tooling, and a configurable page-building platform.",
    tags: [
      "React",
      "TypeScript",
      "Handlebars",
      "Node.js",
      "Express.js",
      "GraphQL",
      "AWS",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "Full-stack work across a consumer eCommerce storefront, Express.js and GraphQL APIs, an internal admin dashboard, cloud services, and integrations. The storefront used React, TypeScript, and Handlebars. The admin dashboard supported products, orders, payments, merchandising, and other commerce operations. A major platform investment was a configurable page-management system designed and built from the ground up.",
      },
      {
        title: "My Contribution",
        content: [
          "Developed customer-facing eCommerce experiences with React, TypeScript, Handlebars, and reusable storefront components",
          "Built and maintained Express.js and GraphQL APIs supporting product catalog, orders, payments, customer accounts, and operational workflows",
          "Contributed to an internal admin dashboard used to manage products, orders, payments, merchandising, and other commerce operations",
          "Designed and built a configurable page-management system from the ground up, enabling internal teams to compose product, landing, and promotional pages",
          "Created reusable page sections and configuration contracts that separated merchandising content from frontend deployments",
          "Worked across frontend, backend, cloud infrastructure, integrations, analytics, and production support",
        ],
      },
      {
        title: "0-to-1 Feature",
        content:
          "One of the key platform investments was a configurable page-building system. Internal users could select reusable page sections, configure content and product data, control ordering and visibility, preview changes, and publish experiences without requiring a custom engineering release for every page update.",
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Admin dashboard → structured page configuration",
          "→ API validation and persistence",
          "→ GraphQL delivery",
          "→ React storefront component registry",
          "Each section type maps to a reusable React component; page definitions are ordered structured data",
          "The admin dashboard controls content and presentation options; the backend validates supported section types and fields",
          "The storefront renders configurations dynamically, and new section types can be introduced without redesigning the entire page system",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Creating a flexible but manageable page schema",
          "Validating configurations before publication",
          "Maintaining compatibility as new section types were added",
          "Keeping storefront rendering consistent",
          "Coordinating changes across dashboard, API, and storefront",
          "Reducing tight coupling between business content and application deployments",
          "Supporting complex commerce operations across products, orders, and payments",
        ],
      },
      {
        title: "Engineering Outcomes",
        content: [
          "Reduced engineering dependency for routine page creation",
          "Enabled faster merchandising and promotional updates",
          "Standardized storefront composition",
          "Improved reuse across product and landing pages",
          "Gave internal teams more control over eCommerce content",
          "Created a foundation for future configurable experiences",
        ],
      },
      {
        title: "Reliability and Confidentiality",
        content:
          "Commerce platforms handle products, orders, and payments, so this portfolio stays intentionally general. It omits customer data, order details, payment information, internal URLs, proprietary schemas, credentials, confidential visuals, and unsupported conversion or revenue metrics.",
      },
      {
        title: "Technologies",
        content: [
          "React, TypeScript, Handlebars for customer-facing storefront experiences",
          "Node.js, Express.js, and GraphQL for APIs and operational workflows",
          "AWS for cloud services supporting the platform",
          "Internal admin dashboard for products, orders, payments, and merchandising",
        ],
      },
    ],
  },
  {
    slug: "custom-learning-management-platform",
    title: "Custom Learning Management & Content Platform",
    subtitle: "American Technical Publishers | Full-Stack Engineering / EdTech",
    organization: "American Technical Publishers",
    roleLabel: "Full-Stack Developer",
    category: "professional",
    categoryLabel: "EdTech",
    abstractVisual: "lms",
    description:
      "Led full-stack development of a custom learning platform, completing and stabilizing a legacy PHP and CodeIgniter system before introducing Laravel and Vue.js to modernize the architecture and expand learner, instructor, and administrative capabilities.",
    seoDescription:
      "Full-stack EdTech engineering across PHP, CodeIgniter, Laravel, Vue.js, MySQL, REST APIs, and LMS integrations for a custom learning platform.",
    tags: [
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Vue.js",
      "JavaScript",
      "MySQL",
      "REST APIs",
    ],
    relatedProjects: [
      {
        label: "LMS Extensions & Interactive Learning Applications",
        href: "/projects/lms-extensions-interactive-learning",
      },
      {
        label: "Interactive 3D & 360° Learning Visualization Platform",
        href: "/projects/interactive-3d-learning-platform",
      },
    ],
    sections: [
      {
        title: "Overview",
        content:
          "A custom learning management and content platform for technical education. Work began by completing and stabilizing an inherited PHP and CodeIgniter system, then introducing Laravel and Vue.js to modernize the architecture while expanding learner, instructor, content-management, assessment, and administrative capabilities.",
      },
      {
        title: "My Contribution",
        content: [
          "Took ownership of a partially completed PHP and CodeIgniter learning management system and drove it through production readiness",
          "Stabilized and optimized legacy workflows before introducing Laravel and Vue.js for newer platform capabilities",
          "Built learner, instructor, content-management, assessment, and administrative functionality across the full stack",
          "Designed REST APIs that delivered learning content through JSON and XML-based integrations",
          "Integrated the custom platform with Moodle, Blackboard, and external learning systems",
          "Worked across frontend development, backend services, database design, deployment, analytics, and production support",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content:
          "The system evolved from a legacy PHP and CodeIgniter application into a more modular platform using Laravel for backend services and Vue.js for interactive interfaces. MySQL stored learning, user, assessment, and content data, while REST APIs exposed content and platform operations to external learning systems.",
      },
      {
        title: "Engineering Challenges",
        content: [
          "Completing an inherited and partially implemented legacy platform",
          "Improving maintainability without disrupting existing users",
          "Introducing Laravel and Vue.js incrementally",
          "Supporting learner, instructor, and administrative workflows",
          "Integrating with external LMS platforms",
          "Maintaining content and data compatibility during modernization",
        ],
      },
      {
        title: "Additional Work",
        content: [
          "Cross-platform desktop applications using Electron, Node.js, Vue.js, Laravel, Bootstrap, and OAuth 2.0",
          "Git-based automatic deployment utility using Lumen, Vue.js, and MySQL",
          "Nuxt.js and Buefy personal/marketing site",
          "Lightweight quiz and learning prototypes",
          "Video upload and validation tooling",
        ],
      },
      {
        title: "Reliability and Confidentiality",
        content:
          "EdTech platforms handle learner and instructional content, so this portfolio stays intentionally general. It omits customer names, course content, proprietary textbook material, internal URLs, unsupported learning-outcome metrics, and confidential visuals.",
      },
      {
        title: "Technologies",
        content: [
          "PHP, CodeIgniter, Laravel, Vue.js, JavaScript, MySQL, REST APIs",
          "HTML5, CSS3, Bootstrap, Ajax, JSON, XML, Apache, Analytics",
        ],
      },
    ],
  },
  {
    slug: "lms-extensions-interactive-learning",
    title: "LMS Extensions & Interactive Learning Applications",
    subtitle: "American Technical Publishers | EdTech / Platform Integrations",
    organization: "American Technical Publishers",
    roleLabel: "Full-Stack Developer",
    category: "professional",
    categoryLabel: "LMS Integrations",
    abstractVisual: "lmsExtensions",
    description:
      "Built Moodle plugins, LMS integrations, and reusable SCORM-compatible learning applications that delivered interactive educational content across Moodle, Blackboard, and custom learning platforms.",
    seoDescription:
      "Moodle plugins, SCORM-compatible interactive learning applications, Vue.js activities, and REST content APIs for LMS delivery.",
    tags: [
      "Moodle",
      "PHP",
      "Vue.js",
      "JavaScript",
      "SCORM",
      "REST APIs",
      "MySQL",
    ],
    relatedProjects: [
      {
        label: "Custom Learning Management & Content Platform",
        href: "/projects/custom-learning-management-platform",
      },
      {
        label: "Interactive 3D & 360° Learning Visualization Platform",
        href: "/projects/interactive-3d-learning-platform",
      },
    ],
    sections: [
      {
        title: "Overview",
        content:
          "LMS extensions and interactive learning applications that delivered educational content through Moodle plugins, reusable SCORM-compatible packages, Vue.js learning activities, and content APIs. Work focused on administration tooling, learner portals, and packaging interactive modules for delivery across Moodle, Blackboard, and custom learning platforms.",
      },
      {
        title: "My Contribution",
        content: [
          "Developed Moodle plugins for bulk course and lesson administration, quick editing, question-bank operations, and scheduled tasks",
          "Built a custom learner portal using Moodle REST APIs",
          "Created interactive HTML5 and JavaScript learning modules packaged for SCORM-compatible LMS delivery",
          "Developed reusable Vue.js learning activities and assessment experiences for integration within LMS environments",
          "Built content APIs supporting JSON, JSONP, and XML formats",
          "Tested learning applications across Moodle, Blackboard, and custom LMS environments",
        ],
      },
      {
        title: "SCORM Packaging",
        content:
          "Interactive learning activities were built as standalone browser applications and packaged for SCORM-compatible delivery. The packages allowed LMS platforms to launch the content and exchange learner completion, status, or assessment information through the SCORM runtime.",
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "LMS environment → SCORM package → interactive learning activity → completion and assessment results",
          "Moodle plugins and Moodle Web Services for administrative and learner workflows",
          "Content APIs exposing JSON, JSONP, and XML for learning content delivery",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Building reusable learning activities that worked across multiple LMS environments",
          "Packaging interactive browser applications for SCORM-compatible delivery",
          "Supporting administrative operations through Moodle plugins and APIs",
          "Keeping content formats flexible across JSON, JSONP, and XML consumers",
        ],
      },
      {
        title: "Reliability and Confidentiality",
        content:
          "This portfolio describes SCORM-compatible packaging at a general level without claiming a specific SCORM version, alternate learning-data standards, or formal certification against every LMS version. Course content, proprietary materials, and unsupported metrics are omitted.",
      },
      {
        title: "Technologies",
        content: [
          "Moodle, PHP, Vue.js, JavaScript, SCORM, REST APIs, MySQL",
          "HTML5, CSS3, XML, JSON, Ajax, Bootstrap, Moodle Web Services",
        ],
      },
    ],
  },
  {
    slug: "interactive-3d-learning-platform",
    title: "Interactive 3D & 360° Learning Visualization Platform",
    subtitle: "American Technical Publishers | Interactive Learning / Web Graphics",
    organization: "American Technical Publishers",
    roleLabel: "Full-Stack Developer",
    category: "professional",
    categoryLabel: "Interactive Learning",
    abstractVisual: "viz3d",
    description:
      "Built interactive 3D and 360-degree visualization tools with administrative asset management and LMS-compatible export capabilities for technical education and training.",
    seoDescription:
      "Interactive 3D and 360° learning visualization with Vue.js, Three.js, WebGL, PHP, MySQL, and SCORM-compatible packaging.",
    tags: [
      "Vue.js",
      "Three.js",
      "JavaScript",
      "PHP",
      "MySQL",
      "WebGL",
      "SCORM",
    ],
    relatedProjects: [
      {
        label: "Custom Learning Management & Content Platform",
        href: "/projects/custom-learning-management-platform",
      },
      {
        label: "LMS Extensions & Interactive Learning Applications",
        href: "/projects/lms-extensions-interactive-learning",
      },
    ],
    sections: [
      {
        title: "Overview",
        content:
          "Interactive 3D and 360-degree visualization tools for technical education and training. The platform combined browser-based model viewers, administrative asset management, and configuration output used in SCORM-compatible learning packages so learners could inspect technical products and components visually within LMS environments.",
      },
      {
        title: "My Contribution",
        content: [
          "Built browser-based 3D viewers capable of rendering OBJ and MTL model assets",
          "Developed administrative tools for managing categories, models, assets, and viewer configurations",
          "Created reusable 360-degree product experiences using Vue.js",
          "Generated configuration and XML output used in SCORM-compatible learning packages",
          "Connected frontend visualization, backend asset management, database storage, and LMS packaging",
          "Designed interactive experiences that allowed learners to inspect technical products and components visually",
        ],
      },
      {
        title: "Technical Architecture",
        variant: "architecture",
        content: [
          "Admin asset management → 3D/360 viewer → model interaction → SCORM package → LMS",
          "Vue.js and Three.js/WebGL for interactive visualization in the browser",
          "PHP and MySQL for asset management, categories, and viewer configuration",
        ],
      },
      {
        title: "Engineering Challenges",
        content: [
          "Rendering technical models reliably in the browser",
          "Managing categories, assets, and viewer configurations administratively",
          "Connecting visualization tooling to LMS-compatible packaging",
          "Keeping 3D and 360 experiences reusable across training contexts",
        ],
      },
      {
        title: "Reliability and Confidentiality",
        content:
          "Visualization work is described without proprietary textbook models, customer names, internal branding, or confidential course assets. SCORM packaging is stated generally without claiming a specific SCORM version or unsupported learning standards.",
      },
      {
        title: "Technologies",
        content: [
          "Vue.js, Three.js, JavaScript, WebGL, PHP, MySQL, SCORM",
          "CodeIgniter, Bootstrap, Knockout.js, OBJ, MTL, XML, HTML5, CSS3",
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
