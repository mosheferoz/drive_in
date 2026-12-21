import { Quote, Star } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { TESTIMONIALS, type Testimonial } from "./content";
import SectionHead from "./SectionHead";

function Card({ t }: { t: Testimonial }) {
  return (
    <figure
      dir="rtl"
      className="relative flex w-[19rem] shrink-0 flex-col rounded-3xl border border-line-strong bg-ink-1 p-6 md:w-[24rem] md:p-7"
    >
      <Quote className="absolute top-6 end-6 h-8 w-8 text-gold/15" aria-hidden />
      <div className="flex gap-0.5 text-gold-light" role="img" aria-label="5 מתוך 5 כוכבים">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-foreground/80">{t.text}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="gold-fill grid h-10 w-10 place-items-center rounded-full font-black text-stone-950" aria-hidden>
          {t.name[0]}
        </span>
        <span>
          <span className="block font-bold">{t.name}</span>
          <span className="block text-sm text-foreground/50">
            {t.city} • {t.vehicle}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const half = Math.ceil(TESTIMONIALS.length / 2);
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead center index="08" eyebrow="לקוחות מספרים" title="לקוחות ממליצים" />
      </div>

      <div className="relative mt-14 space-y-4">
        <Marquee dir="ltr" pauseOnHover repeat={3} className="[--duration:70s] [--gap:1rem]">
          {TESTIMONIALS.slice(0, half).map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </Marquee>
        <Marquee dir="ltr" reverse pauseOnHover repeat={3} className="[--duration:80s] [--gap:1rem]">
          {TESTIMONIALS.slice(half).map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background md:w-48" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background md:w-48" aria-hidden />
      </div>
    </section>
  );
}
