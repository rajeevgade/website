import { Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <Section id="contact" className="border-t border-border">
      <SectionHeading
        title="Contact"
        subtitle="Open to engineering leadership roles and senior IC positions."
      />
      <div className="max-w-2xl space-y-6">
        <div className="flex flex-wrap gap-2">
          <Button
            nativeButton={false}
            render={<a href={`mailto:${siteConfig.email}`} />}
            variant="outline"
          >
            <Mail data-icon="inline-start" />
            {siteConfig.email}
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
          <Button
            nativeButton={false}
            render={
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Download data-icon="inline-start" />
            Download Resume
          </Button>
        </div>
        <p className="text-[15px] leading-6 text-muted-foreground">
          Email is the fastest way to reach me. I typically respond within a
          few business days.
        </p>
      </div>
    </Section>
  );
}
