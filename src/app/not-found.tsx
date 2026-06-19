import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-xl text-foreground">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Button
        nativeButton={false}
        render={<Link href="/" />}
        className="mt-8"
      >
        Go Home
      </Button>
    </Container>
  );
}
