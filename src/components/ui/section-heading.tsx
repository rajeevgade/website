import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn("mb-10", align === "center" && "text-center", className)}
    >
      <h2 className="text-xl text-foreground sm:text-2xl">{title}</h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}
