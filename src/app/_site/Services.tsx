"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";
import { DotPattern } from "@/components/ui/dot-pattern";
import { MagicCard } from "@/components/ui/magic-card";
import { SERVICES } from "./content";
import { ServiceIcon } from "./icons";
import SectionHead from "./SectionHead";

// Bento placement per card (lg: 6-column grid).
const LAYOUT = [
  "lg:col-span-3 lg:row-span-2 min-h-[26rem]",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
];

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          index="03"
          eyebrow="מה אנחנו קונים"
          title="השירותים שלנו"
          lead="קונים בכל הארץ • פינוי מיידי • תשלום במקום • כל הערבויות הכספיות"
        />

        <ul className="mt-14 grid auto-rows-[minmax(12.5rem,auto)] gap-4 lg:grid-cols-6">
          {SERVICES.map((s, i) => {
            const I = ServiceIcon[s.icon];
            const hero = i === 0;
            return (
              <BlurFade as="li" key={s.title} inView delay={0.07 * i} className={cn(LAYOUT[i], "flex")}>
                <MagicCard
                  className="group w-full overflow-hidden rounded-3xl"
                  gradientSize={300}
                  gradientColor="rgba(224,179,74,0.09)"
                  gradientFrom="#e0b34a"
                  gradientTo="#ff7a2f"
                >
                  <div className="relative flex h-full flex-col justify-end overflow-hidden p-7 md:p-9">
                    {hero ? (
                      <>
                        <Image
                          src="/images/hero_tablet.jpg"
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover object-[30%_55%] opacity-70 transition-transform duration-[1.6s] ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-1 via-ink-1/70 to-transparent" />
                      </>
                    ) : (
                      <>
                        <DotPattern
                          width={18}
                          height={18}
                          className="text-foreground/[0.07] [mask-image:radial-gradient(260px_circle_at_15%_20%,white,transparent)]"
                        />
                        <I className="absolute -top-6 -left-6 h-48 w-48 text-foreground opacity-[0.05] transition duration-700 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:opacity-[0.09]" />
                      </>
                    )}

                    <div className="relative">
                      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-line-strong bg-background/60 text-foreground backdrop-blur-md">
                        <I className="h-10 w-10" />
                      </span>
                      <h3 className={cn("mt-6 font-black tracking-tight", hero ? "text-3xl md:text-4xl" : "text-2xl")}>
                        {s.title}
                      </h3>
                      <p className={cn("mt-2 leading-relaxed text-foreground/65", hero && "max-w-md text-lg")}>
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </MagicCard>
              </BlurFade>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
