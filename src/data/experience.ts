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
      "Full-stack R&D and enterprise engineering — IoT monitoring platforms, Vue dashboards, Node-RED workflows, backend services, and cloud deployment workflows.",
    highlights: [
      "Contributed across frontend, workflow automation, backend services, and infrastructure for an R&D IoT platform",
      "Built Vue.js dashboards and Node-RED flows connecting device telemetry, environmental data, and third-party APIs",
      "Implemented Node.js and AWS Lambda services plus infrastructure-as-code for repeatable R&D environments",
    ],
    relatedProjects: [
      {
        label: "Cloud-Native IoT Monitoring & Automation Platform",
        href: "/projects/cloud-native-iot-platform",
      },
    ],
  },
  {
    title: "Senior Full Stack Developer",
    company: "Spirit Hub",
    location: "Chicago, Illinois",
    period: "Sep 2020 – Jul 2021",
    summary:
      "End-to-end ownership on a consumer eCommerce storefront, GraphQL APIs, internal operations dashboard, and a 0-to-1 configurable page system.",
    highlights: [
      "Built customer-facing eCommerce experiences with React, TypeScript, and Handlebars",
      "Maintained Express.js and GraphQL APIs for catalog, orders, payments, and operations",
      "Designed and shipped a configurable page-management system for product, landing, and promotional pages",
    ],
    relatedProjects: [
      {
        label: "Composable eCommerce & Merchandising Platform",
        href: "/projects/composable-ecommerce-platform",
      },
    ],
  },
  {
    title: "Digital Media Programmer / Full Stack Developer",
    company: "American Technical Publishers, Inc.",
    location: "Chicago, Illinois",
    period: "Jun 2016 – Sep 2020",
    compact: true,
    summary:
      "Developed custom learning platforms, Moodle extensions, SCORM-compatible learning applications, REST integrations, desktop tools, and interactive 3D training experiences.",
    highlights: [
      "Led full-stack development of a custom learning platform from legacy PHP/CodeIgniter through Laravel and Vue.js modernization",
      "Built Moodle plugins, SCORM-compatible interactive learning applications, and content APIs for LMS delivery",
      "Created interactive 3D and 360° visualization tools with administrative asset management and LMS packaging",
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
      {
        label: "Interactive 3D & 360° Learning Visualization Platform",
        href: "/projects/interactive-3d-learning-platform",
      },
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
