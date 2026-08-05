import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects";

const swingSlugs = [
  "professional-healthcare-platform-work",
  "healthcare-mobile-application",
  "healthcare-data-etl-platform",
  "serverless-healthcare-integration-platform",
] as const;

function projectText(slug: string) {
  const project = getProjectBySlug(slug);
  expect(project).toBeDefined();
  return JSON.stringify(project);
}

describe("Swing Therapeutics portfolio projects", () => {
  it("keeps the Internal Healthcare Platform project", () => {
    const internal = getProjectBySlug("professional-healthcare-platform-work");
    expect(internal?.title).toBe("Internal Healthcare Platform");
    expect(internal?.organization).toBe("Swing Therapeutics");
  });

  it("includes all three new project cards and detail routes", () => {
    const mobile = getProjectBySlug("healthcare-mobile-application");
    const etl = getProjectBySlug("healthcare-data-etl-platform");
    const api = getProjectBySlug("serverless-healthcare-integration-platform");

    expect(mobile?.title).toBe("Healthcare Mobile Application");
    expect(etl?.title).toBe("Healthcare Data & ETL Platform");
    expect(api?.title).toBe("Serverless Healthcare Integration Platform");

    const slugs = getAllProjectSlugs();
    expect(slugs).toEqual(
      expect.arrayContaining([
        "healthcare-mobile-application",
        "healthcare-data-etl-platform",
        "serverless-healthcare-integration-platform",
      ])
    );
  });

  it("uses distinct project summaries", () => {
    const summaries = swingSlugs.map(
      (slug) => getProjectBySlug(slug)?.description
    );
    expect(new Set(summaries).size).toBe(4);
  });

  it("uses the recommended safe slugs", () => {
    expect(getProjectBySlug("healthcare-mobile-application")).toBeTruthy();
    expect(getProjectBySlug("healthcare-data-etl-platform")).toBeTruthy();
    expect(
      getProjectBySlug("serverless-healthcare-integration-platform")
    ).toBeTruthy();
  });

  it("limits card technology chips", () => {
    expect(getProjectBySlug("healthcare-mobile-application")?.tags.length).toBeLessThanOrEqual(6);
    expect(getProjectBySlug("healthcare-data-etl-platform")?.tags.length).toBeLessThanOrEqual(6);
    expect(
      getProjectBySlug("serverless-healthcare-integration-platform")?.tags.length
    ).toBeLessThanOrEqual(7);
  });

  it("describes the API project as REST with outbound GraphQL client", () => {
    const project = getProjectBySlug("serverless-healthcare-integration-platform")!;
    const text = JSON.stringify(project);
    expect(text).toMatch(/REST/);
    expect(text).toMatch(/outbound GraphQL client/i);
    expect(text).toMatch(/GraphQL client/);
    expect(text).not.toMatch(/GraphQL server/i);
    expect(text).toMatch(/public API REST-based|public application API remained REST|public REST contract/i);
  });

  it("keeps ECS Fargate on ETL only and excludes it from the API project", () => {
    const etl = projectText("healthcare-data-etl-platform");
    const api = projectText("serverless-healthcare-integration-platform");
    expect(etl).toMatch(/ECS Fargate/);
    expect(api).not.toMatch(/ECS/);
  });

  it("excludes Route 53, DynamoDB production claims, and Step Functions from API project", () => {
    const api = projectText("serverless-healthcare-integration-platform");
    expect(api).not.toMatch(/Route 53/);
    expect(api).not.toMatch(/DynamoDB/);
    expect(api).not.toMatch(/Step Functions/);
  });

  it("keeps the mobile Expo/Firebase stack", () => {
    const mobile = getProjectBySlug("healthcare-mobile-application");
    expect(mobile?.tags).toEqual(
      expect.arrayContaining(["React Native", "Expo", "Firebase"])
    );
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

  it("omits common NDA-sensitive identifiers", () => {
    const combined = swingSlugs.map(projectText).join("\n");
    expect(combined).not.toMatch(/arn:aws/i);
    expect(combined).not.toMatch(/vpc-/i);
    expect(combined).not.toMatch(/subnet-/i);
    expect(combined).not.toMatch(/sg-/i);
    expect(combined).not.toMatch(/AKIA[0-9A-Z]{16}/);
    expect(combined).not.toMatch(/\bPHI\b/);
    expect(combined).not.toMatch(/UXCam/i);
  });

  it("includes SEO descriptions for the three new projects", () => {
    expect(getProjectBySlug("healthcare-mobile-application")?.seoDescription).toBeTruthy();
    expect(getProjectBySlug("healthcare-data-etl-platform")?.seoDescription).toBeTruthy();
    expect(
      getProjectBySlug("serverless-healthcare-integration-platform")?.seoDescription
    ).toBeTruthy();
  });

  it("uses Lead Software Engineer role wording, not manager/director titles", () => {
    for (const slug of swingSlugs) {
      const role = getProjectBySlug(slug)?.roleLabel ?? "";
      expect(role).toMatch(/Lead Software Engineer/);
      expect(role).not.toMatch(/Manager|Director|Principal|Founder/i);
    }
  });

  it("keeps project links resolvable for every published slug", () => {
    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(getProjectBySlug(project.slug)?.title).toBe(project.title);
    }
  });
});
