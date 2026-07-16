import type { Metadata } from "next";
import { ProjectsList } from "@/components/projects/projects-list";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Rajeev Gade — AI engineering, full-stack platforms, client websites, open-source tools, and work in progress.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-12 sm:py-14">
      <ProjectsList />
    </Container>
  );
}
