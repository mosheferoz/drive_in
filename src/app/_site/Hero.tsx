import Image from "next/image";
import { Phone, ShieldCheck } from "lucide-react";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Particles } from "@/components/ui/particles";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { WordRotate } from "@/components/ui/word-rotate";
import {
  HERO_ROTATOR,
  OFFICE_PHONE,
  OFFICE_PHONE_TEL,
  STATS,
  WHATSAPP_LINK,
} from "./content";
import { WhatsappIcon } from "./icons";
import { GoldFlow } from "./Gold";

const ALT = "גרר עם רכב לפירוק, דרייב אין";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Photo — one crop per breakpoint, slow push-in */}
      <div className="ken-burns absolute inset-0 -z-20">
        <Image
          src="/images/hero_mobile.jpg"
          alt={ALT}
          fill
          className="object-cover object-[center_62%] md:hidden"
          sizes="(max-width: 767px) 100vw, 1px"
          loading="eager"
          fetchPriority="high"
        />
        <Image
          src="/images/hero_tablet.jpg"
          alt={ALT}
          fill
          className="hidden object-cover object-[center_60%] md:block lg:hidden"
          sizes="(min-width: 768px) and (max-width: 1023px) 100vw, 1px"
          loading="eager"
          fetchPriority="high"
        />
        <Image
          src="/images/hero_desktop.jpg"
          alt={ALT}
          fill
          className="hidden object-cover object-center lg:block 2xl:hidden"
          sizes="(min-width: 1024px) 100vw, 1px"
          loading="eager"
          fetchPriority="high"
        />
        <Image
          src="/images/hero_wide.jpg"
          alt={ALT}
          fill
          className="hidden object-cover object-center 2xl:block"
          sizes="(min-width: 1536px) 100vw, 1px"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Grade: copy side darkened, floor fades into the page */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/35 to-background md:bg-gradient-to-l md:from-background/90 md:via-background/45 md:to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-background via-background/70 to-transparent"
        aria-hidden
      />
      <Particles
        className="absolute inset-0 -z-10"
        quantity={70}
        staticity={40}
        ease={70}
        size={0.5}
        color="#e0b34a"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-28 pb-10 md:px-8 md:pt-32">
        <BlurFade delay={0.1}>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4 text-gold-light" strokeWidth={1.75} />
            <AnimatedShinyText
              shimmerWidth={120}
              className="mx-0 text-sm font-semibold text-foreground/80 dark:text-foreground/80 dark:via-white"
            >
              <GoldFlow className="font-extrabold">מעל 15 שנות</GoldFlow> ניסיון
              בענף הרכב
            </AnimatedShinyText>
          </div>
        </BlurFade>

        <h1 className="mt-7 max-w-3xl text-[2.75rem] leading-[1.02] font-black tracking-tight sm:text-6xl lg:text-[5.5rem]">
          <BlurFade as="span" delay={0.2} className="block">
            קניית רכבים
          </BlurFade>
          <BlurFade as="span" delay={0.3} className="block">
            לתיקון ופירוק
          </BlurFade>
          <BlurFade as="span" delay={0.45} className="block">
            <WordRotate
              words={HERO_ROTATOR}
              duration={2600}
              className="pb-2 animate-gradient bg-linear-to-r from-[#E0B34A] via-[#FFF3C4] to-[#E0B34A] bg-size-[300%_100%] bg-clip-text text-transparent motion-reduce:animate-none"
            />
          </BlurFade>
        </h1>

        <BlurFade delay={0.6}>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
            בכל מצב, בכל הארץ. צוות מקצועי, פינוי מיידי, תשלום במקום וכל הערבויות
            הכספיות הנדרשות. מעל 5,000 כלי רכב עוברים אצלנו בשנה.
          </p>
          <p className="mt-7 text-base font-bold text-foreground">
            יש לכם רכב למכירה? נסגור עסקה תוך דקות.
          </p>
        </BlurFade>

        <BlurFade delay={0.75}>
          <div className="mt-5 flex flex-row gap-3">
            <ShimmerButton
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              shimmerColor="#fff6dc"
              shimmerSize="0.08em"
              background="linear-gradient(90deg,#E0B34A,#F7D774 50%,#E0B34A)"
              className="flex-1 gap-2.5 px-5 py-3.5 text-base font-extrabold text-stone-950 shadow-2xl shadow-gold/25 sm:flex-none sm:px-8 sm:py-4"
            >
              <WhatsappIcon className="relative h-5 w-5" />
              <span className="relative">
                <span className="sm:hidden">וואטסאפ</span>
                <span className="hidden sm:inline">דברו איתנו בוואטסאפ</span>
              </span>
            </ShimmerButton>
            <a
              href={`tel:${OFFICE_PHONE_TEL}`}
              className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3.5 text-base font-bold backdrop-blur-md transition hover:border-white/40 hover:bg-white/10 sm:flex-none sm:px-8 sm:py-4"
            >
              <Phone className="h-5 w-5 text-gold-light transition-transform group-hover:-rotate-12" />
              <span className="sm:hidden">חייגו</span>
              <span className="hidden sm:inline">
                חייגו: <span dir="ltr">{OFFICE_PHONE}</span>
              </span>
            </a>
          </div>
          <p className="mt-6 text-sm text-foreground/55">
            * פינוי מיידי בכל הארץ • תשלום במזומן או בהעברה • זמני תגובה ופינוי מהירים
          </p>
        </BlurFade>
      </div>

      {/* Instrument panel — the four numbers */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-8 md:px-8 md:pb-10">
        <BlurFade delay={0.9}>
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line-strong bg-ink-1/60 backdrop-blur-xl lg:grid-cols-4">
            {STATS.map((s, i) => (
              <li
                key={s.label}
                className="relative flex flex-col gap-1 border-line px-5 py-5 md:px-7 md:py-6 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:not(:nth-child(2n))]:border-e lg:[&:not(:last-child)]:border-e"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-gold/70" dir="ltr" aria-hidden>
                  0{i + 1}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-3xl font-black tracking-tight whitespace-nowrap md:text-5xl" dir="ltr">
                    <GoldFlow>
                      <NumberTicker value={s.value} delay={1} />
                      {s.suffix}
                    </GoldFlow>
                  </span>
                  {s.unit && (
                    <span className="text-sm font-semibold text-gold-light/80 md:text-base">{s.unit}</span>
                  )}
                </span>
                <span className="text-sm text-foreground/60">{s.label}</span>
              </li>
            ))}
          </ul>
        </BlurFade>
      </div>
    </section>
  );
}
