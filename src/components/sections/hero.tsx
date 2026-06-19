import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section id="home" className="border-b border-border py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm text-muted-foreground">{siteConfig.title}</p>
          <h1 className="mt-2 text-3xl text-foreground sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            {siteConfig.subtitle}
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-6 text-muted-foreground">
            {siteConfig.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            <Button
              nativeButton={false}
              render={<Link href="/projects" />}
            >
              View Projects
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
            >
              <Download data-icon="inline-start" />
              View Resume
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
            >
              <GitHubIcon data-icon="inline-start" />
              GitHub
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
            >
              <LinkedInIcon data-icon="inline-start" />
              LinkedIn
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
