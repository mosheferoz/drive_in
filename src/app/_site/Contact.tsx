import { Mail, MapPin, Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Ripple } from "@/components/ui/ripple";
import { ADDRESS, EMAIL, OFFICE_PHONE, OFFICE_PHONE_TEL, WHATSAPP_LINK } from "./content";
import ContactForm from "./ContactForm";
import { WhatsappIcon } from "./icons";
import { Gold } from "./Gold";

const CHANNELS = [
  { href: `tel:${OFFICE_PHONE_TEL}`, label: "טלפון משרד", value: OFFICE_PHONE, Icon: Phone, ltr: true },
  { href: WHATSAPP_LINK, label: "וואטסאפ", value: OFFICE_PHONE, Icon: WhatsappIcon, ltr: true, external: true },
  { href: `mailto:${EMAIL}`, label: "מייל", value: EMAIL, Icon: Mail, ltr: true },
  { href: null, label: "כתובת המשרד", value: ADDRESS, Icon: MapPin, ltr: false },
] as const;

export default function Contact() {
  return (
    <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" aria-hidden>
        <Ripple mainCircleSize={260} mainCircleOpacity={0.14} numCircles={9} className="[--foreground:#e0b34a]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <BlurFade inView>
          <p className="eyebrow">
            <span className="font-mono text-gold/60" dir="ltr">09</span>
            יצירת קשר
          </p>
          <h2 className="mt-4 text-4xl leading-[1.08] font-black tracking-tight text-balance md:text-6xl">
            יש לכם רכב, משאית, מסחרי או <Gold>אופנוע למכירה?</Gold>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/65">
            השאירו פרטים ונחזור אליכם תוך זמן קצר עם הצעת מחיר הוגנת. בזמני תגובה ופינוי
            מהירים, מקבלים פנייה, נותנים הצעה, סוגרים עסקה.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {CHANNELS.map((c) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-strong text-gold-light transition group-hover:border-transparent group-hover:bg-gold group-hover:text-stone-950">
                    <c.Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-foreground/45">{c.label}</span>
                    <span className={c.ltr ? "block font-bold break-all" : "block font-bold"} dir={c.ltr ? "ltr" : undefined} style={c.ltr ? { textAlign: "right" } : undefined}>
                      {c.value}
                    </span>
                  </span>
                </>
              );
              const cls =
                "group flex items-center gap-3.5 rounded-2xl border border-line bg-ink-1/70 p-4 backdrop-blur-md transition hover:border-gold/40";
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      className={cls}
                      {...("external" in c ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </BlurFade>

        <BlurFade inView delay={0.1}>
          <ContactForm />
        </BlurFade>
      </div>
    </section>
  );
}
