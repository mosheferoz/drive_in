import { Marquee } from "@/components/ui/marquee";
import { TAPE } from "./content";

/** Two crossing tow-yard tapes. Decorative: every phrase is said elsewhere. */
export default function Tape() {
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-14" aria-hidden>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[2.5deg] border-y border-black/40 bg-ink-2 shadow-2xl">
        <div className="hazard h-1.5 opacity-80" />
        <Marquee dir="ltr" reverse className="py-3 [--duration:55s] [--gap:2rem]" repeat={3}>
          {TAPE.map((t) => (
            <span key={t} dir="rtl" className="flex items-center gap-8 text-lg font-bold text-foreground/40 md:text-xl">
              {t}
              <span className="text-gold/50">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
      <div className="gold-fill relative rotate-[1.5deg] shadow-2xl shadow-black/60">
        <Marquee dir="ltr" className="py-3.5 [--duration:40s] [--gap:2rem]" repeat={3}>
          {TAPE.map((t) => (
            <span key={t} dir="rtl" className="flex items-center gap-8 text-xl font-black text-stone-950 md:text-2xl">
              {t}
              <span className="text-stone-950/40">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
