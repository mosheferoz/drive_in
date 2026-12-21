"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ADDRESS } from "./content";
import { Gold, GoldFlow } from "./Gold";

export default function Compound() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-[-14%_0] -z-20">
        <Image
          src="/images/yard_aerial2.jpg"
          alt="צילום אוויר של מתחם דרייב אין, מאות כלי רכב לשרידים ולפירוק"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-background via-background/75 to-background/20" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-transparent to-background" aria-hidden />


      <div className="mx-auto max-w-7xl px-5 py-32 md:px-8 md:py-44">
        <BlurFade inView className="max-w-xl">
          <p className="eyebrow">
            <span className="font-mono text-gold/60" dir="ltr">05</span>
            המתחם שלנו
          </p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight md:text-6xl">
            מתחם תפעולי של <Gold>20,000 מ״ר</Gold>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/75">
            מאות כלי רכב נכנסים ויוצאים מהמתחם שלנו מדי חודש: שרידים, משאיות, מסחריים
            ואופנועים. תשתית, לוגיסטיקה וצוות מקצועי שמאפשרים לנו לתת לכם מענה מהיר, הוגן
            ומסודר בכל רחבי הארץ.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-strong bg-line-strong">
            <div className="bg-background/80 p-5 backdrop-blur-md">
              <p className="text-4xl leading-none font-black">
                <GoldFlow>
                  <span dir="ltr"><NumberTicker value={20000} /></span>{" "}
                  <span className="text-2xl">מ״ר</span>
                </GoldFlow>
              </p>
              <p className="mt-2 text-sm text-foreground/60">מתחם תפעולי</p>
            </div>
            <div className="bg-background/80 p-5 backdrop-blur-md">
              <p className="text-4xl leading-none font-black">
                <GoldFlow>
                  <span dir="ltr"><NumberTicker value={5000} />+</span>
                </GoldFlow>
              </p>
              <p className="mt-2 text-sm text-foreground/60">כלי רכב בשנה</p>
            </div>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 text-sm text-foreground/55">
            <MapPin className="h-4 w-4 text-gold" /> {ADDRESS}
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
