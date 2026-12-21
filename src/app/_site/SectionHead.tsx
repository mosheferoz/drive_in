import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";

export default function SectionHead({
  index,
  eyebrow,
  title,
  lead,
  center = false,
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <BlurFade inView className={cn(center && "text-center", className)}>
      <p className={cn("eyebrow", center && "justify-center")}>
        <span className="font-mono text-gold/60" dir="ltr">
          {index}
        </span>
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl leading-[1.08] font-black tracking-tight text-balance md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-lg leading-relaxed text-foreground/65",
            center && "mx-auto"
          )}
        >
          {lead}
        </p>
      )}
    </BlurFade>
  );
}
