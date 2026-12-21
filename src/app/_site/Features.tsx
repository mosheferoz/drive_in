"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { FEATURES } from "./content";
import { FeatureIcon } from "./icons";
import SectionHead from "./SectionHead";
import { Gold } from "./Gold";

export default function Features() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHead
            index="01"
            eyebrow="למה דווקא אנחנו"
            title={
              <>
                למה דווקא <Gold>דרייב אין?</Gold>
              </>
            }
          />
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const I = FeatureIcon[f.icon];
            return (
              <BlurFade as="li" key={f.title} inView delay={0.06 * i}>
                <MagicCard
                  className="h-full rounded-3xl"
                  gradientSize={260}
                  gradientColor="rgba(224,179,74,0.10)"
                  gradientFrom="#e0b34a"
                  gradientTo="#ff7a2f"
                >
                  <div className="relative flex h-full flex-col p-7 md:p-8">
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line-strong bg-gradient-to-b from-white/[0.07] to-transparent text-gold-light">
                        <I className="h-7 w-7" />
                      </span>
                      <span className="font-mono text-xs text-foreground/25" dir="ltr" aria-hidden>
                        /0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-8 text-xl font-extrabold">{f.title}</h3>
                    <p className="mt-2 leading-relaxed text-foreground/60">{f.desc}</p>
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
