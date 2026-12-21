"use client";

import Image from "next/image";
import { ArrowDownLeft } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Lens } from "@/components/ui/lens";
import { TextReveal } from "@/components/ui/text-reveal";
import { MANIFESTO, MANIFESTO_GOLD } from "./content";
import SectionHead from "./SectionHead";
import { Gold } from "./Gold";

export function Manifesto() {
  return (
    <section aria-label="הגישה שלנו" className="relative">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden />
      <TextReveal highlight={MANIFESTO_GOLD} className="h-[170vh]">{MANIFESTO}</TextReveal>
    </section>
  );
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 pt-8 pb-24 md:pb-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHead
            index="02"
            eyebrow="אודות החברה"
            title={
              <>
                דרייב אין ס.ע, הכתובת שלכם לקנייה ומכירה של{" "}
                <Gold>שרידי רכבים</Gold>
              </>
            }
          />
          <BlurFade inView delay={0.1}>
            <div className="mt-8 space-y-5 text-[17px] leading-[1.8] text-foreground/70">
              <p>
                <strong className="font-bold text-foreground">דרייב אין ס.ע בע״מ</strong> הינה
                חברה ישראלית עצמאית הפועלת בתחום הרכב, ומתמחה בקנייה ומכירה של רכבי שרידים,
                משאיות, רכבים מסחריים ואופנועים, בין אם לצורכי תיקון והחזרה לכביש ובין אם לצורכי
                פירוק וניצול חלקים.
              </p>
              <p>
                החברה מבוססת על ניסיון מקצועי של למעלה מ15 שנים, דורות אחורה בענף הרכב, תוך
                היכרות עמוקה עם עולם השרידים, הלוגיסטיקה, הסחר והתפעול מול כלל הגורמים המקצועיים
                בענף: מוסכים, מפרקים, סוחרים, חברות ביטוח, חברות ליסינג, יבואנים, ולקוחות פרטיים
                בארץ ובחו״ל.
              </p>
              <p>
                אנו מאמינים בעבודה מקצועית, שקופה ומהירה: מקבלים פנייה, נותנים הצעה, סוגרים
                עסקה.
              </p>
            </div>
            <a
              href="#services"
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-line-strong py-2 ps-6 pe-2 font-bold transition hover:border-gold/60"
            >
              לשירותים שלנו
              <span className="gold-fill grid h-9 w-9 place-items-center rounded-full text-stone-950 transition-transform group-hover:-rotate-45">
                <ArrowDownLeft className="h-4 w-4" />
              </span>
            </a>
          </BlurFade>
        </div>

        <BlurFade inView delay={0.15} className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-ink-1 p-2">
            <div className="relative overflow-hidden rounded-[1.6rem]">
              <Lens zoomFactor={2.2} lensSize={180} ariaLabel="הגדלת התמונה">
                <Image
                  src="/images/yard_aerial1.jpg"
                  alt="מבט אווירי על מתחם דרייב אין מלא בכלי רכב"
                  width={1600}
                  height={900}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              </Lens>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 pt-20">
                <p className="text-xl font-extrabold">מעל 5,000 כלי רכב בשנה</p>
                <p className="text-sm text-foreground/70">שירות מקצועי בכל רחבי הארץ</p>
              </div>
            </div>
            <BorderBeam size={140} duration={9} colorFrom="#e0b34a" colorTo="#ff7a2f" borderWidth={1.5} />
          </div>
          <div className="gold-fill absolute -bottom-6 start-6 rounded-2xl px-6 py-4 text-stone-950 shadow-2xl shadow-black/50 md:-start-6">
            <p className="text-4xl leading-none font-black" dir="ltr">
              15+
            </p>
            <p className="mt-1 text-sm font-bold">שנות ניסיון</p>
          </div>
          <p className="mt-10 hidden text-end text-xs text-foreground/40 md:block">
            רחפו מעל התמונה כדי להתקרב למתחם
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
