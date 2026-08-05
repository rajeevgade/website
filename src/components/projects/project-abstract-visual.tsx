import type { AbstractVisual } from "@/types";
import { cn } from "@/lib/utils";

const labels: Record<AbstractVisual, string> = {
  internal: "Abstract diagram of an internal web platform",
  mobile: "Abstract diagram of a healthcare mobile application",
  etl: "Abstract diagram of a data and ETL pipeline",
  api: "Abstract diagram of a serverless integration platform",
  cms: "Abstract diagram of a CMS-to-mobile publishing pipeline",
  iot: "Abstract diagram of an IoT monitoring and automation platform",
  ecommerce: "Abstract diagram of a composable eCommerce page and merchandising platform",
  lms: "Abstract diagram of a custom learning management platform",
  lmsExtensions: "Abstract diagram of LMS extensions and SCORM learning activities",
  viz3d: "Abstract diagram of an interactive 3D and 360 learning visualization platform",
};

function Node({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-md border border-border bg-background px-2.5 py-1.5 text-center text-xs text-foreground",
        className
      )}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <span className="text-xs text-muted-foreground" aria-hidden="true">
      →
    </span>
  );
}

function Down() {
  return (
    <span className="text-xs text-muted-foreground" aria-hidden="true">
      ↓
    </span>
  );
}

function MobileVisual() {
  return (
    <div className="flex items-center justify-center gap-4">
      <div
        className="flex w-24 flex-col gap-2 rounded-2xl border-2 border-border bg-muted/20 p-3"
        aria-hidden="true"
      >
        <div className="h-2 w-8 self-center rounded-full bg-muted-foreground/30" />
        <div className="space-y-1.5">
          <div className="h-8 rounded-md border border-border bg-background" />
          <div className="h-6 rounded-md border border-border bg-background" />
          <div className="h-6 rounded-md border border-border bg-background" />
        </div>
        <div className="mt-1 flex justify-center gap-1">
          <span className="size-1.5 rounded-full bg-muted-foreground/40" />
          <span className="size-1.5 rounded-full bg-muted-foreground/40" />
          <span className="size-1.5 rounded-full bg-muted-foreground/40" />
        </div>
      </div>
      <div className="hidden flex-col gap-2 sm:flex" aria-hidden="true">
        <Node>Auth</Node>
        <Node>Progress</Node>
        <Node>Notifications</Node>
        <Node>Secure config</Node>
      </div>
    </div>
  );
}

function EtlVisual() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      aria-hidden="true"
    >
      <Node>Object storage</Node>
      <Arrow />
      <Node>Staging tables</Node>
      <Arrow />
      <Node>Transforms</Node>
      <Arrow />
      <Node>Warehouse</Node>
    </div>
  );
}

function ApiVisual() {
  return (
    <div className="flex flex-col items-center gap-2" aria-hidden="true">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>API Gateway</Node>
        <Arrow />
        <Node>NestJS Lambda</Node>
      </div>
      <Down />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>MySQL</Node>
        <Node>Firestore</Node>
        <Node>S3</Node>
        <Node>Cache</Node>
      </div>
      <Down />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>SQS worker</Node>
        <Node>Scheduled jobs</Node>
        <Node>External systems</Node>
      </div>
    </div>
  );
}

function InternalVisual() {
  return (
    <div className="flex flex-col items-center gap-3" aria-hidden="true">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>Staff dashboard</Node>
        <Node>Permission shield</Node>
      </div>
      <Down />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>Workflow graph</Node>
        <Arrow />
        <Node>Report table</Node>
      </div>
    </div>
  );
}

function CmsVisual() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      aria-hidden="true"
    >
      <Node>CMS Authoring</Node>
      <Arrow />
      <Node>Validation</Node>
      <Arrow />
      <Node>Content Transformation</Node>
      <Arrow />
      <Node>Media Migration</Node>
      <Arrow />
      <Node>Firestore Publishing</Node>
      <Arrow />
      <Node>Mobile Application</Node>
    </div>
  );
}

function IotVisual() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      aria-hidden="true"
    >
      <Node>IoT devices and environmental sensors</Node>
      <Arrow />
      <Node>Node-RED workflows</Node>
      <Arrow />
      <Node>AWS Lambda processing</Node>
      <Arrow />
      <Node>Vue.js operational dashboards</Node>
    </div>
  );
}

function EcommerceVisual() {
  return (
    <div className="flex flex-col items-center gap-3" aria-hidden="true">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>Admin configuration</Node>
        <Arrow />
        <Node>Reusable page sections</Node>
        <Arrow />
        <Node>GraphQL API</Node>
        <Arrow />
        <Node>Customer-facing storefront</Node>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>Product catalog</Node>
        <Node>Orders</Node>
        <Node>Payments</Node>
        <Node>Merchandising</Node>
        <Node>Cloud services</Node>
      </div>
    </div>
  );
}

function LmsVisual() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      aria-hidden="true"
    >
      <Node>Learner portal</Node>
      <Arrow />
      <Node>Content and assessments</Node>
      <Arrow />
      <Node>Laravel/PHP services</Node>
      <Arrow />
      <Node>MySQL</Node>
      <Arrow />
      <Node>External LMS integrations</Node>
    </div>
  );
}

function LmsExtensionsVisual() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      aria-hidden="true"
    >
      <Node>LMS environment</Node>
      <Arrow />
      <Node>SCORM package</Node>
      <Arrow />
      <Node>Interactive learning activity</Node>
      <Arrow />
      <Node>Completion and assessment results</Node>
    </div>
  );
}

function Viz3dVisual() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      aria-hidden="true"
    >
      <Node>Admin asset management</Node>
      <Arrow />
      <Node>3D/360 viewer</Node>
      <Arrow />
      <Node>Model interaction</Node>
      <Arrow />
      <Node>SCORM package</Node>
      <Arrow />
      <Node>LMS</Node>
    </div>
  );
}

export function ProjectAbstractVisual({
  visual,
  className,
}: {
  visual: AbstractVisual;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "rounded-lg border border-border bg-muted/20 px-4 py-6",
        className
      )}
      aria-label={labels[visual]}
    >
      {visual === "mobile" && <MobileVisual />}
      {visual === "etl" && <EtlVisual />}
      {visual === "api" && <ApiVisual />}
      {visual === "internal" && <InternalVisual />}
      {visual === "cms" && <CmsVisual />}
      {visual === "iot" && <IotVisual />}
      {visual === "ecommerce" && <EcommerceVisual />}
      {visual === "lms" && <LmsVisual />}
      {visual === "lmsExtensions" && <LmsExtensionsVisual />}
      {visual === "viz3d" && <Viz3dVisual />}
      <figcaption className="mt-4 text-center text-xs text-muted-foreground">
        Abstract architecture diagram — no product screenshots
      </figcaption>
    </figure>
  );
}
