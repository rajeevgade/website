import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects";

const swingSlugs = [
  "internal-healthcare-operations-platform",
  "healthcare-mobile-application",
  "structured-content-platform",
  "healthcare-data-etl-platform",
  "serverless-healthcare-integration-platform",
] as const;

function projectText(slug: string) {
  const project = getProjectBySlug(slug);
  expect(project).toBeDefined();
  return JSON.stringify(project);
}

describe("Swing Therapeutics portfolio projects", () => {
  it("includes five Swing project cards and distinct routes", () => {
    const titles = swingSlugs.map((slug) => getProjectBySlug(slug)?.title);
    expect(titles).toEqual([
      "Internal Healthcare Operations Platform",
      "Healthcare Mobile Application",
      "Structured Content Platform & Publishing Pipeline",
      "Healthcare Data & ETL Platform",
      "Serverless Healthcare Integration Platform",
    ]);
    expect(getAllProjectSlugs()).toEqual(expect.arrayContaining([...swingSlugs]));
  });

  it("uses distinct project summaries", () => {
    const summaries = swingSlugs.map(
      (slug) => getProjectBySlug(slug)?.description
    );
    expect(new Set(summaries).size).toBe(5);
  });

  it("keeps React/Next.js/Vite/Firebase/React Flow on the internal platform", () => {
    const tags = getProjectBySlug("internal-healthcare-operations-platform")!.tags;
    expect(tags).toEqual(
      expect.arrayContaining(["React", "Next.js", "TypeScript", "Vite", "Firebase"])
    );
  });

  it("describes the structured content platform with Sanity-to-Firebase publishing", () => {
    const project = getProjectBySlug("structured-content-platform")!;
    const text = JSON.stringify(project);

    expect(project.tags).toEqual(
      expect.arrayContaining([
        "Sanity Studio",
        "TypeScript",
        "React",
        "GROQ",
        "Firebase",
        "Zod",
        "GitHub Actions",
      ])
    );
    expect(project.tags.length).toBeLessThanOrEqual(7);
    expect(text).toMatch(/Sanity Studio/);
    expect(text).toMatch(/GROQ/);
    expect(text).toMatch(/Firebase/);
    expect(text).toMatch(/English and Spanish/);
    expect(text).toMatch(/development/);
    expect(text).toMatch(/QA/);
    expect(text).toMatch(/staging/);
    expect(text).toMatch(/production/);
    expect(text).toMatch(/Sanity-to-Firebase|Sanity CMS → Cloud Firestore|Sanity CMS authoring/i);
    expect(text).toMatch(/full snapshot synchronization/i);
    expect(project.relatedProjects?.[0]?.href).toBe(
      "/projects/healthcare-mobile-application"
    );
    expect(project.seoDescription).toBeTruthy();
  });

  it("keeps CMS publishing direction and excludes unsupported sync claims", () => {
    const text = projectText("structured-content-platform");
    expect(text).not.toMatch(/Firestore-to-Sanity/i);
    expect(text).not.toMatch(/bidirectional/i);
    expect(text).not.toMatch(/real-time/i);
    expect(text).not.toMatch(/exactly-once/i);
    expect(text).not.toMatch(/Next\.js/);
    expect(text).not.toMatch(/Kafka/);
    expect(text).not.toMatch(/Redis/);
    expect(text).not.toMatch(/AWS Lambda/);
    expect(text).not.toMatch(/Cloud Functions/);
    expect(text).not.toMatch(/French/);
  });

  it("limits card technology chips for mobile, ETL, backend, and CMS projects", () => {
    expect(getProjectBySlug("healthcare-mobile-application")!.tags.length).toBeLessThanOrEqual(7);
    expect(getProjectBySlug("healthcare-data-etl-platform")!.tags.length).toBeLessThanOrEqual(7);
    expect(
      getProjectBySlug("serverless-healthcare-integration-platform")!.tags.length
    ).toBeLessThanOrEqual(7);
    expect(getProjectBySlug("structured-content-platform")!.tags.length).toBeLessThanOrEqual(7);
  });

  it("keeps React Native/Expo on mobile", () => {
    const mobile = getProjectBySlug("healthcare-mobile-application");
    expect(mobile?.tags).toEqual(
      expect.arrayContaining(["React Native", "Expo", "Firebase", "GitHub Actions"])
    );
  });

  it("keeps ECS Fargate only on ETL and NestJS only on backend", () => {
    const etl = projectText("healthcare-data-etl-platform");
    const api = projectText("serverless-healthcare-integration-platform");
    const cms = projectText("structured-content-platform");

    expect(etl).toMatch(/ECS Fargate/);
    expect(api).not.toMatch(/ECS/);
    expect(cms).not.toMatch(/ECS/);

    expect(api).toMatch(/NestJS/);
    expect(etl).not.toMatch(/NestJS/);
    expect(cms).not.toMatch(/NestJS/);
  });

  it("describes the API project as REST with outbound GraphQL client", () => {
    const text = projectText("serverless-healthcare-integration-platform");
    expect(text).toMatch(/REST/);
    expect(text).toMatch(/outbound GraphQL client/i);
    expect(text).not.toMatch(/GraphQL server/i);
  });

  it("excludes Route 53, DynamoDB, and Step Functions from the API project", () => {
    const api = projectText("serverless-healthcare-integration-platform");
    expect(api).not.toMatch(/Route 53/);
    expect(api).not.toMatch(/DynamoDB/);
    expect(api).not.toMatch(/Step Functions/);
  });

  it("does not include confidential screenshots or unsupported metrics", () => {
    for (const slug of swingSlugs) {
      const project = getProjectBySlug(slug)!;
      expect(project.mediaPlaceholders).toBeUndefined();
      const text = JSON.stringify(project);
      expect(text).not.toMatch(/%/);
      expect(text).not.toMatch(/\d+\s*(ms|seconds|users|records|requests)/i);
      expect(text).not.toMatch(/screenshot\.png/i);
    }
  });

  it("omits NDA-sensitive identifiers and internal product names", () => {
    const combined = swingSlugs.map(projectText).join("\n");
    expect(combined).not.toMatch(/Swingodon/i);
    expect(combined).not.toMatch(/Stanza/i);
    expect(combined).not.toMatch(/arn:aws/i);
    expect(combined).not.toMatch(/vpc-/i);
    expect(combined).not.toMatch(/subnet-/i);
    expect(combined).not.toMatch(/sg-/i);
    expect(combined).not.toMatch(/AKIA[0-9A-Z]{16}/);
    expect(combined).not.toMatch(/\bPHI\b/);
    expect(combined).not.toMatch(/UXCam/i);
    expect(combined).not.toMatch(/Healthie/i);
    expect(combined).not.toMatch(/projectId/i);
    expect(combined).not.toMatch(/dataset[-_]?name/i);
  });

  it("includes SEO descriptions for all Swing projects", () => {
    for (const slug of swingSlugs) {
      expect(getProjectBySlug(slug)?.seoDescription).toBeTruthy();
    }
  });

  it("uses Lead Software Engineer role wording, not manager titles", () => {
    for (const slug of swingSlugs) {
      const role = getProjectBySlug(slug)?.roleLabel ?? "";
      expect(role).toMatch(/Lead Software Engineer/);
      expect(role).not.toMatch(/Manager|Director|Principal|Founder/i);
    }
  });

  it("shows Swing as previous employment ending July 1, 2026 with related projects", () => {
    const swing = experience.find((item) => item.company === "Swing Therapeutics");
    expect(swing?.period).toBe("Mar 2022 – July 1, 2026");
    expect(swing?.current).toBe(false);
    expect(swing?.relatedProjects?.map((p) => p.href)).toEqual(
      expect.arrayContaining([
        "/projects/internal-healthcare-operations-platform",
        "/projects/healthcare-mobile-application",
        "/projects/structured-content-platform",
        "/projects/healthcare-data-etl-platform",
        "/projects/serverless-healthcare-integration-platform",
      ])
    );
  });

  it("keeps project links resolvable for every published slug", () => {
    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(getProjectBySlug(project.slug)?.title).toBe(project.title);
    }
  });
});

describe("Charter Communications IoT project", () => {
  const slug = "cloud-native-iot-platform";

  it("renders the Charter IoT project card and route metadata", () => {
    const project = getProjectBySlug(slug)!;
    expect(project.title).toBe(
      "Cloud-Native IoT Monitoring & Automation Platform"
    );
    expect(project.organization).toBe("Charter Communications");
    expect(project.roleLabel).toBe("Senior Software Engineer");
    expect(project.category).toBe("professional");
    expect(project.abstractVisual).toBe("iot");
    expect(project.seoDescription).toMatch(/Vue\.js/);
    expect(project.seoDescription).toMatch(/Node-RED/);
    expect(project.seoDescription).toMatch(/AWS Lambda/);
    expect(getAllProjectSlugs()).toContain(slug);
  });

  it("uses the confirmed summary and contribution areas", () => {
    const project = getProjectBySlug(slug)!;
    expect(project.description).toMatch(/R&D IoT platform/);
    expect(project.description).toMatch(/device telemetry/);
    expect(project.description).toMatch(/environmental data/);
    expect(project.description).toMatch(/robotics-related integrations/);

    const text = projectText(slug);
    expect(text).toMatch(/Vue\.js dashboards/);
    expect(text).toMatch(/Node-RED/);
    expect(text).toMatch(/AWS Lambda/);
    expect(text).toMatch(/infrastructure-as-code/i);
    expect(text).toMatch(/R&D/);
  });

  it("lists only confirmed technologies", () => {
    const project = getProjectBySlug(slug)!;
    expect(project.tags).toEqual([
      "Vue.js",
      "JavaScript",
      "Node.js",
      "Node-RED",
      "AWS Lambda",
      "REST APIs",
      "Infrastructure as Code",
      "IoT Integrations",
    ]);
  });

  it("excludes unsupported AWS services and stack claims", () => {
    const text = projectText(slug);
    expect(text).not.toMatch(/TypeScript/);
    expect(text).not.toMatch(/AWS IoT Core/);
    expect(text).not.toMatch(/\bMQTT\b/);
    expect(text).not.toMatch(/DynamoDB/);
    expect(text).not.toMatch(/API Gateway/);
    expect(text).not.toMatch(/\bS3\b/);
    expect(text).not.toMatch(/CloudWatch/);
    expect(text).not.toMatch(/\bSNS\b/);
    expect(text).not.toMatch(/\bSQS\b/);
    expect(text).not.toMatch(/CloudFormation/);
    expect(text).not.toMatch(/Terraform/);
    expect(text).not.toMatch(/Docker/);
  });

  it("avoids proprietary names, AQI claims, and unsupported metrics", () => {
    const text = projectText(slug);
    expect(text).not.toMatch(/Boston Dynamics/i);
    expect(text).not.toMatch(/\bAQI\b/);
    expect(text).not.toMatch(/screenshot\.png/i);
    expect(text).not.toMatch(/%/);
    expect(text).not.toMatch(/\d+\s*(devices|sensors|ms|uptime|latency)/i);
    expect(getProjectBySlug(slug)!.mediaPlaceholders).toBeUndefined();
  });

  it("links from Charter experience and keeps accessible project metadata", () => {
    const charter = experience.find(
      (item) => item.company === "Charter Communications"
    );
    expect(charter?.relatedProjects?.map((p) => p.href)).toContain(
      `/projects/${slug}`
    );
    expect(charter?.summary).toMatch(/R&D/);

    const project = getProjectBySlug(slug)!;
    expect(project.sections.some((s) => s.title === "Overview")).toBe(true);
    expect(project.sections.some((s) => s.title === "My Contribution")).toBe(
      true
    );
    expect(
      project.sections.some((s) => s.title === "Technical Architecture")
    ).toBe(true);
  });
});

describe("SpiritHub composable eCommerce project", () => {
  const slug = "composable-ecommerce-platform";

  it("renders the SpiritHub project card and route metadata", () => {
    const project = getProjectBySlug(slug)!;
    expect(project.title).toBe("Composable eCommerce & Merchandising Platform");
    expect(project.organization).toBe("SpiritHub");
    expect(project.roleLabel).toBe("Full-Stack Developer");
    expect(project.category).toBe("professional");
    expect(project.abstractVisual).toBe("ecommerce");
    expect(project.seoDescription).toMatch(/React/);
    expect(project.seoDescription).toMatch(/GraphQL/);
    expect(project.seoDescription).toMatch(/page-building/i);
    expect(getAllProjectSlugs()).toContain(slug);
  });

  it("uses the confirmed summary, 0-to-1 feature, and contributions", () => {
    const project = getProjectBySlug(slug)!;
    expect(project.description).toMatch(/0-to-1 configurable page system/);
    expect(project.description).toMatch(/GraphQL API/);
    expect(project.description).toMatch(/internal operations dashboard/);

    const text = projectText(slug);
    expect(text).toMatch(/Handlebars/);
    expect(text).toMatch(/Express\.js/);
    expect(text).toMatch(/0-to-1 Feature/);
    expect(text).toMatch(/configurable page-building system/);
    expect(text).toMatch(/component registry/);
    expect(text).toMatch(/Admin dashboard/);
  });

  it("lists only confirmed primary technologies", () => {
    expect(getProjectBySlug(slug)!.tags).toEqual([
      "React",
      "TypeScript",
      "Handlebars",
      "Node.js",
      "Express.js",
      "GraphQL",
      "AWS",
    ]);
  });

  it("avoids invented AWS services, metrics, and confidential commerce details", () => {
    const text = projectText(slug);
    expect(text).not.toMatch(
      /DynamoDB|API Gateway|CloudFormation|Terraform|Lambda|S3|CloudWatch/i
    );
    expect(text).not.toMatch(/Stripe|PayPal|Braintree/i);
    expect(text).not.toMatch(/%/);
    expect(text).not.toMatch(/\d+\s*(orders|users|customers|revenue|conversion)/i);
    expect(text).not.toMatch(/screenshot\.png/i);
    expect(text).not.toMatch(/schema\.[a-z]|password|api[_-]?key|secret/i);
    expect(getProjectBySlug(slug)!.mediaPlaceholders).toBeUndefined();
  });

  it("includes qualitative outcomes and links from Spirit Hub experience", () => {
    const text = projectText(slug);
    expect(text).toMatch(/Reduced engineering dependency/);
    expect(text).toMatch(/faster merchandising/);
    expect(text).toMatch(/Standardized storefront composition/);

    const spirit = experience.find((item) => item.company === "Spirit Hub");
    expect(spirit?.relatedProjects?.map((p) => p.href)).toContain(
      `/projects/${slug}`
    );
    expect(spirit?.summary).toMatch(/configurable page system/);
  });
});

describe("American Technical Publishers projects", () => {
  const atpSlugs = [
    "custom-learning-management-platform",
    "lms-extensions-interactive-learning",
    "interactive-3d-learning-platform",
  ] as const;

  it("includes three ATP project cards with distinct routes", () => {
    expect(atpSlugs.map((slug) => getProjectBySlug(slug)?.title)).toEqual([
      "Custom Learning Management & Content Platform",
      "LMS Extensions & Interactive Learning Applications",
      "Interactive 3D & 360° Learning Visualization Platform",
    ]);
    expect(getAllProjectSlugs()).toEqual(expect.arrayContaining([...atpSlugs]));
    for (const slug of atpSlugs) {
      const project = getProjectBySlug(slug)!;
      expect(project.organization).toBe("American Technical Publishers");
      expect(project.roleLabel).toBe("Full-Stack Developer");
      expect(project.seoDescription).toBeTruthy();
      expect(project.mediaPlaceholders).toBeUndefined();
    }
  });

  it("keeps CodeIgniter and Laravel on the custom LMS project", () => {
    const text = projectText("custom-learning-management-platform");
    expect(text).toMatch(/CodeIgniter/);
    expect(text).toMatch(/Laravel/);
    expect(text).toMatch(/Vue\.js/);
    expect(text).toMatch(/MySQL/);
    expect(getProjectBySlug("custom-learning-management-platform")!.tags).toEqual(
      expect.arrayContaining(["PHP", "Laravel", "CodeIgniter", "Vue.js", "MySQL"])
    );
  });

  it("keeps Moodle and SCORM on LMS extensions without unsupported standards", () => {
    const project = getProjectBySlug("lms-extensions-interactive-learning")!;
    const text = JSON.stringify(project);
    expect(text).toMatch(/Moodle/);
    expect(text).toMatch(/SCORM/);
    expect(text).not.toMatch(/SCORCH/i);
    expect(text).not.toMatch(/SCORM 2004/);
    expect(text).not.toMatch(/TypeScript/);
    expect(text).not.toMatch(/Blackboard plugin/i);
    expect(project.tags).not.toEqual(
      expect.arrayContaining(["xAPI", "LTI", "AICC", "TypeScript"])
    );
    const technologies = project.sections.find((s) => s.title === "Technologies");
    expect(JSON.stringify(technologies)).not.toMatch(/xAPI|LTI|AICC/i);
  });

  it("keeps Three.js and Vue.js on the visualization project", () => {
    const project = getProjectBySlug("interactive-3d-learning-platform")!;
    expect(project.tags).toEqual(
      expect.arrayContaining(["Vue.js", "Three.js", "WebGL", "SCORM"])
    );
    const text = JSON.stringify(project);
    expect(text).toMatch(/OBJ/);
    expect(text).toMatch(/MTL/);
    expect(text).toMatch(/360/);
  });

  it("includes Additional Work without promoting it as a standalone case study", () => {
    const lms = getProjectBySlug("custom-learning-management-platform")!;
    const additional = lms.sections.find((s) => s.title === "Additional Work");
    expect(additional).toBeDefined();
    expect(JSON.stringify(additional)).toMatch(/Electron/);
    expect(JSON.stringify(additional)).toMatch(/Lumen/);
    expect(JSON.stringify(additional)).toMatch(/Nuxt/);
    expect(getProjectBySlug("electron-desktop-apps")).toBeUndefined();
  });

  it("omits unsupported metrics and SCORCH wording across ATP projects", () => {
    const combined = atpSlugs.map(projectText).join("\n");
    expect(combined).not.toMatch(/SCORCH/i);
    expect(combined).not.toMatch(/%/);
    expect(combined).not.toMatch(/\d+\s*(users|learners|students|revenue)/i);
    expect(combined).not.toMatch(/screenshot\.png/i);
    for (const slug of atpSlugs) {
      const technologies = getProjectBySlug(slug)!.sections.find(
        (s) => s.title === "Technologies"
      );
      expect(JSON.stringify(technologies)).not.toMatch(/xAPI|LTI|AICC/i);
    }
  });

  it("groups the three featured projects under one ATP experience entry", () => {
    const atp = experience.find(
      (item) => item.company === "American Technical Publishers, Inc."
    );
    expect(atp?.summary).toMatch(/SCORM-compatible/);
    expect(atp?.relatedProjects?.map((p) => p.href)).toEqual(
      expect.arrayContaining([
        "/projects/custom-learning-management-platform",
        "/projects/lms-extensions-interactive-learning",
        "/projects/interactive-3d-learning-platform",
      ])
    );
    expect(
      experience.filter((item) =>
        item.company.includes("American Technical Publishers")
      )
    ).toHaveLength(1);
  });
});
