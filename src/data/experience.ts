import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    title: "Lead Software Engineer",
    company: "Swing Therapeutics",
    location: "San Francisco, California",
    period: "Mar 2022 – July 1, 2026",
    current: false,
    summary:
      "Led hands-on engineering across mobile, content infrastructure, internal operations, backend integrations, cloud workflows, and data systems for a healthcare technology company.",
    highlights: [
      "Led hands-on development of a React, Next.js, and TypeScript internal operations platform with SSO, RBAC, reporting, and React Flow automation",
      "Contributed as a primary engineer and technical lead on a React Native and Expo production mobile application",
      "Designed and maintained a Sanity content platform and TypeScript Sanity-to-Firebase publishing pipeline",
      "Built and evolved a NestJS serverless REST backend with SQS workflows, scheduled jobs, and external system integrations",
      "Operated a Python ETL platform transforming versioned JSON exports into MySQL warehouse datasets on Lambda and ECS Fargate",
    ],
    relatedProjects: [
      {
        label: "Internal Healthcare Operations Platform",
        href: "/projects/internal-healthcare-operations-platform",
      },
      {
        label: "Healthcare Mobile Application",
        href: "/projects/healthcare-mobile-application",
      },
      {
        label: "Structured Content Platform & Publishing Pipeline",
        href: "/projects/structured-content-platform",
      },
      {
        label: "Healthcare Data & ETL Platform",
        href: "/projects/healthcare-data-etl-platform",
      },
      {
        label: "Serverless Healthcare Integration Platform",
        href: "/projects/serverless-healthcare-integration-platform",
      },
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "Charter Communications",
    location: "Centennial, Colorado",
    period: "Aug 2021 – Mar 2022",
    summary:
      "Full-stack work on enterprise web applications — UIs, backend components, identity integrations, and release workflows.",
    highlights: [
      "Built Vue and React interfaces and Node.js backend components integrated with third-party APIs",
      "Implemented authentication flows using OIDC, SAML, and OAuth in production systems",
      "Improved application performance, reliability, and deployment workflows with QA and operations",
    ],
  },
  {
    title: "Senior Full Stack Developer",
    company: "Spirit Hub",
    location: "Chicago, Illinois",
    period: "Sep 2020 – Jul 2021",
    summary:
      "End-to-end ownership on business and customer-facing e-commerce applications across the full stack.",
    highlights: [
      "Built React SPAs, REST APIs, database schemas, job queues, and third-party integrations",
      "Implemented video-on-demand infrastructure on AWS with Node.js",
      "Supported deployments, monitoring, testing, and code reviews across the platform",
    ],
  },
  {
    title: "Digital Media Programmer / Full Stack Developer",
    company: "American Technical Publishers, Inc.",
    location: "Chicago, Illinois",
    period: "Jun 2016 – Sep 2020",
    compact: true,
    summary:
      "Learning platforms, desktop apps, 3D/360 product tools, and LMS integrations for educational publishing.",
    highlights: [
      "Built LMS and web applications with Laravel, Vue, React, Nuxt, PHP, and MySQL; developed Electron desktop apps",
      "Created 3D model and 360° product libraries with Three.js; built Moodle/Blackboard plugins and SCORM tools",
      "Modernized legacy systems via caching, stored procedures, and framework migrations; implemented SSO/OAuth APIs",
    ],
  },
  {
    title: "Engineer – MAS / Web Developer",
    company: "Netxcell Private Limited",
    location: "Hyderabad, India",
    period: "Aug 2013 – 2014",
    compact: true,
    summary:
      "PHP/MySQL web applications and operational backend workflows.",
    highlights: [
      "Developed web applications with PHP and MySQL; automated ETL file processing with shell scripts",
      "Monitored application logs and responded to production issues for business operations",
    ],
  },
  {
    title: "Web Developer",
    company: "Focus I Group Private Limited",
    location: "Hyderabad, India",
    period: "Aug 2012 – 2013",
    compact: true,
    summary:
      "Websites, e-commerce applications, and backend integrations for client delivery.",
    highlights: [
      "Built PHP/MySQL applications with CodeIgniter and responsive frontends using JavaScript, jQuery, and Bootstrap",
      "Developed e-commerce sites on WordPress, Joomla, and OpenCart with PayPal and payment API integrations",
    ],
  },
];
