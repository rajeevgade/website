import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ProjectNotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-xl text-foreground">Project not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The project you&apos;re looking for doesn&apos;t exist or may have been
        moved.
      </p>
      <Button
        nativeButton={false}
        render={<Link href="/projects" />}
        className="mt-8"
      >
        <ArrowLeft data-icon="inline-start" />
        Back to Projects
      </Button>
    </Container>
  );
}
