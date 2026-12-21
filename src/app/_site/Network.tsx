"use client";

import Image from "next/image";
import { createRef, useRef, useState, type RefObject } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { BUY_LIST, NETWORK_FROM, NETWORK_TO, SELL_LIST } from "./content";
import SectionHead from "./SectionHead";
import { Gold, GoldFlow } from "./Gold";

function Node({
  label,
  nodeRef,
  side,
}: {
  label: string;
  nodeRef: RefObject<HTMLSpanElement | null>;
  side: "from" | "to";
}) {
  return (
    <li className="flex">
      <span
        ref={nodeRef}
        className={cn(
          "relative z-10 inline-flex w-full items-center gap-2.5 rounded-full border bg-ink-1 px-4 py-2.5 text-sm font-bold whitespace-nowrap shadow-xl shadow-black/40 md:text-base",
          side === "from" ? "border-line-strong" : "border-gold/35"
        )}
      >
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            side === "from" ? "bg-foreground/40" : "bg-gold-light shadow-[0_0_12px] shadow-gold"
          )}
          aria-hidden
        />
        {label}
      </span>
    </li>
  );
}

export default function Network() {
  const container = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  // One stable ref object per node; created once, never read during render.
  const [from] = useState(() => NETWORK_FROM.map(() => createRef<HTMLSpanElement>()));
  const [to] = useState(() => NETWORK_TO.map(() => createRef<HTMLSpanElement>()));

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div
        className="absolute top-1/3 left-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          center
          index="04"
          eyebrow="קונים ומוכרים"
          title={
            <>
              כל הענף עובר <Gold>דרכנו</Gold>
            </>
          }
          lead="היכרות עמוקה עם עולם השרידים, הלוגיסטיקה, הסחר והתפעול מול כלל הגורמים המקצועיים בענף, בארץ ובחו״ל."
        />

        {/* The diagram: sellers → Drive In → buyers. Stacks vertically on phones. */}
        <div
          ref={container}
          className="relative mx-auto mt-16 flex max-w-5xl flex-col items-center gap-14 lg:flex-row lg:justify-between lg:gap-6"
        >
          <div className="w-full lg:w-56">
            <p className="mb-4 text-center text-xs font-semibold tracking-[0.2em] text-foreground/45 lg:text-start">
              מי מוכר לנו
            </p>
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-6">
              {NETWORK_FROM.map((l, i) => (
                <Node key={l} label={l} nodeRef={from[i]} side="from" />
              ))}
            </ul>
          </div>

          <div
            ref={hub}
            className="relative z-10 grid h-36 w-36 shrink-0 place-items-center rounded-full border border-gold/40 bg-ink-1 shadow-[0_0_80px_-10px] shadow-gold/40 md:h-44 md:w-44"
          >
            <span className="absolute inset-3 rounded-full border border-dashed border-gold/25 motion-safe:animate-[spin_30s_linear_infinite]" aria-hidden />
            <Image
              src="/images/logo-light.png"
              alt="דרייב אין"
              width={1132}
              height={261}
              className="w-24 md:w-28"
            />
          </div>

          <div className="w-full lg:w-56">
            <p className="mb-4 text-center text-xs font-semibold tracking-[0.2em] text-gold-light/70 lg:text-end">
              למי אנחנו מוכרים
            </p>
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-6">
              {NETWORK_TO.map((l, i) => (
                <Node key={l} label={l} nodeRef={to[i]} side="to" />
              ))}
            </ul>
          </div>

          {from.map((r, i) => (
            <AnimatedBeam
              key={`f${i}`}
              containerRef={container}
              fromRef={r}
              toRef={hub}
              curvature={(i - 1.5) * 14}
              duration={4 + i * 0.4}
              delay={i * 0.3}
              pathColor="#f5ecd7"
              pathOpacity={0.08}
              gradientStartColor="#f5ecd7"
              gradientStopColor="#e0b34a"
            />
          ))}
          {to.map((r, i) => (
            <AnimatedBeam
              key={`t${i}`}
              containerRef={container}
              fromRef={hub}
              toRef={r}
              curvature={(i - 1.5) * -14}
              duration={4 + i * 0.4}
              delay={1.2 + i * 0.3}
              pathColor="#e0b34a"
              pathOpacity={0.12}
              gradientStartColor="#e0b34a"
              gradientStopColor="#ff7a2f"
            />
          ))}
        </div>

        {/* The two lists, word for word */}
        <div className="mt-24 grid gap-5 lg:grid-cols-2">
          <BlurFade inView>
            <article className="h-full rounded-[2rem] border border-line-strong bg-ink-1/80 p-8 md:p-10">
              <p className="eyebrow">מה אנחנו קונים?</p>
              <h3 className="mt-3 text-3xl font-black">כל סוגי הרכב, בכל מצב</h3>
              <ul className="mt-8 divide-y divide-line">
                {BUY_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-foreground/80">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line-strong text-foreground/70">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </BlurFade>
          <BlurFade inView delay={0.1}>
            <article className="relative h-full overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-b from-[#2a1f12] to-ink-1 p-8 md:p-10">
              <p className="eyebrow">מה אנחנו מוכרים?</p>
              <h3 className="mt-3 text-3xl font-black">
                פלטפורמה מסודרת <GoldFlow>לסוחרים ולמוסכים</GoldFlow>
              </h3>
              <ul className="mt-8 divide-y divide-gold/10">
                {SELL_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-foreground/85">
                    <span className="gold-fill mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-stone-950">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <BorderBeam size={180} duration={11} colorFrom="#e0b34a" colorTo="#ff7a2f" />
            </article>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
