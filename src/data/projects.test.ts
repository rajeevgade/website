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
