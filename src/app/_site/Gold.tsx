import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { AuroraText } from "@/components/ui/aurora-text";
import { cn } from "@/lib/utils";

/** Gold palette shared by every Magic UI gold effect on the site. */
export const GOLD = ["#F7D774", "#E0B34A", "#FFF3C4", "#C9962B"];

/** Headline gold — Magic UI Aurora Text. Short phrases only (inline-block). */
export function Gold({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <AuroraText colors={GOLD} speed={0.8} className={cn("pb-[0.08em]", className)}>
      {children}
    </AuroraText>
  );
}

/** Gold for numbers and running text — Magic UI Animated Gradient Text (wraps, no duplicate copy). */
export function GoldFlow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <AnimatedGradientText colorFrom="#E0B34A" colorTo="#FFF3C4" speed={1.2} className={className}>
      {children}
    </AnimatedGradientText>
  );
}
