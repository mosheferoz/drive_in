import { Plus } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { buildFaqJsonLd } from "../site-config";
import { FAQS, WHATSAPP_LINK } from "./content";
import { WhatsappIcon } from "./icons";
import SectionHead from "./SectionHead";

export default function Faq() {
  return (
    <section id="faq" className="relative scroll-mt-24 py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead index="07" eyebrow="שאלות נפוצות" title="שאלות ותשובות" />
          <BlurFade inView delay={0.1}>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 flex items-center gap-4 rounded-3xl border border-line-strong bg-ink-1 p-5 transition hover:border-[#25D366]/50"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white">
                <WhatsappIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-bold">יש לכם שאלה אחרת?</span>
                <span className="block text-sm text-foreground/55">דברו איתנו בוואטסאפ</span>
              </span>
            </a>
          </BlurFade>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {FAQS.map((f, i) => (
            <BlurFade key={f.q} inView delay={0.05 * i}>
              <details className="group" name="faq">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-6 text-lg font-bold md:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-xs text-gold/60" dir="ltr" aria-hidden>
                    0{i + 1}
                  </span>
                  <span className="flex-1 transition-colors group-hover:text-gold-light">{f.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-300 group-open:rotate-45 group-open:border-transparent group-open:bg-gold group-open:text-stone-950">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="faq-body max-w-2xl pe-14 ps-10 pb-7 leading-[1.8] text-foreground/65">{f.a}</p>
              </details>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
