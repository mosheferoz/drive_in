"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import { Camera, CheckCheck, ChevronRight, Mic, Phone, Plus, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";
import { Iphone } from "@/components/ui/iphone";
import { STEPS } from "./content";
import { Gold } from "./Gold";
import SectionHead from "./SectionHead";

/* ------------------------------------------------------------------ */
/*  The chat: a seller and Drive In on WhatsApp, one beat per step.    */
/*  Illustrative only — wording comes from the steps and the FAQ.      */
/* ------------------------------------------------------------------ */

type Msg = { from: "me" | "them"; text: string; time: string; step: number; card?: boolean };

const CHAT: Msg[] = [
  { from: "me", text: "אהלן, יש לי אוטו אחרי תאונה. אתם קונים?", time: "09:41", step: 0 },
  { from: "them", text: "אהלן אחי 🙏 ברור. תשלח לי יצרן, דגם, שנה ומה המצב שלו", time: "09:41", step: 0 },
  { from: "me", text: "שלחתי לך תמונות 📷", time: "09:43", step: 1 },
  { from: "them", text: "ראיתי. אני נותן לך מחיר הוגן, בלי סיפורים ובלי למשוך אותך. מתאים?", time: "09:44", step: 1 },
  { from: "me", text: "סגור 🤝 מתי אתם באים?", time: "09:46", step: 2 },
  { from: "them", text: "מתי שנוח לך. מחר בבוקר טוב לך? 🚛", time: "09:46", step: 2 },
  { from: "me", text: "מעולה, תודה גבר", time: "09:47", step: 2 },
  { from: "them", text: "שולם במקום · האוטו על הגרר", time: "10:30", step: 3, card: true },
];

const BEAT = 1500; // ms between messages
const TYPING = 900; // ms of "typing…" before each reply

function useChat(active: boolean) {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!active) return;
    let t: number;
    if (shown >= CHAT.length) {
      t = window.setTimeout(() => setShown(0), 4200); // hold the ending, then replay
    } else if (CHAT[shown].from === "them" && !typing) {
      t = window.setTimeout(() => setTyping(true), shown === 0 ? 400 : BEAT - TYPING);
    } else if (typing) {
      t = window.setTimeout(() => {
        setTyping(false);
        setShown((n) => n + 1);
      }, TYPING);
    } else {
      t = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 700 : BEAT);
    }
    return () => window.clearTimeout(t);
  }, [active, shown, typing]);

  const last = CHAT[Math.max(0, Math.min(shown, CHAT.length) - 1)];
  return { shown, typing, step: shown === 0 ? -1 : last.step };
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-[9%] pt-[5%] text-[11px] font-semibold text-white" dir="ltr">
      <span className="w-12">9:41</span>
      <span className="flex items-center gap-1">
        <svg viewBox="0 0 18 12" className="h-2.5 w-[18px]" fill="currentColor" aria-hidden>
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-2.5 w-4" fill="currentColor" aria-hidden>
          <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.6 10.6 0 0 0 8 .4 10.6 10.6 0 0 0 .5 3.4l1.2 1.3A8.8 8.8 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.2-1.3A7.2 7.2 0 0 0 8 4a7.2 7.2 0 0 0-4.9 1.9l1.2 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.5c.6 0 1.1.2 1.5.6L8 11.6 6.5 9.9c.4-.4.9-.6 1.5-.6Z" />
        </svg>
        <span className="relative ms-0.5 h-[11px] w-[22px] rounded-[3px] border border-white/40 p-[1.5px]">
          <span className="block h-full w-[78%] rounded-[1.5px] bg-white" />
          <span className="absolute top-1/2 -right-[3px] h-1 w-[1.5px] -translate-y-1/2 rounded-r bg-white/40" />
        </span>
      </span>
    </div>
  );
}

function Bubble({ m }: { m: Msg }) {
  const me = m.from === "me";
  if (m.card) {
    return (
      <div className="w-[82%] self-start overflow-hidden rounded-xl rounded-ss-sm bg-[#202c33] shadow-sm">
        <div className="relative h-24">
          <Image src="/images/hero_tablet.jpg" alt="" fill sizes="240px" className="object-cover object-[30%_60%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#202c33] to-transparent" />
        </div>
        <div className="px-3 pb-2">
          <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#25D366]">
            <CheckCheck className="h-4 w-4" /> {m.text}
          </p>
          <p className="mt-0.5 text-[11px] text-white/55">מזומן או העברה, ישר על המקום 💪</p>
          <p className="mt-1 text-end text-[10px] text-white/40" dir="ltr">
            {m.time}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div
      className={cn(
        "relative max-w-[80%] rounded-xl px-2.5 pt-1.5 pb-1 text-[13px] leading-snug text-[#e9edef] shadow-sm",
        me ? "self-end rounded-se-sm bg-[#005c4b]" : "self-start rounded-ss-sm bg-[#202c33]"
      )}
    >
      {m.text}
      <span className="float-end ms-2 mt-1.5 flex items-center gap-0.5 text-[10px] text-white/50" dir="ltr">
        {m.time}
        {me && <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" />}
      </span>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex gap-1 self-start rounded-xl rounded-ss-sm bg-[#202c33] px-3 py-2.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-white/50"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

function WhatsAppScreen({ shown, typing }: { shown: number; typing: boolean }) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [shown, typing]);

  return (
    <div className="flex h-full flex-col bg-[#0b141a]" dir="rtl">
      <div className="bg-[#1f2c34]">
        <StatusBar />
        <div className="flex items-center gap-2 px-3 pt-2.5 pb-2.5 text-white">
          <ChevronRight className="h-5 w-5 shrink-0 text-[#25D366]" />
          <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-[#2a1d12] ring-1 ring-[#e0b34a]/40">
            <Image src="/images/logo-light.png" alt="" width={1132} height={261} className="w-6" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold">דרייב אין ס.ע</span>
            <span className="block text-[10px] text-white/55">{typing ? "מקליד/ה…" : "חשבון עסקי"}</span>
          </span>
          <Video className="h-[18px] w-[18px] text-[#25D366]" />
          <Phone className="ms-2 h-4 w-4 text-[#25D366]" />
        </div>
      </div>

      <div
        ref={list}
        className="no-scrollbar flex flex-1 flex-col gap-1.5 overflow-y-auto px-2.5 py-3"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <span className="mx-auto mb-1 rounded-md bg-[#182229] px-2 py-0.5 text-[10px] text-white/55">היום</span>
        <AnimatePresence initial={false}>
          {CHAT.slice(0, shown).map((m, i) => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="flex flex-col"
            >
              <Bubble m={m} />
            </motion.div>
          ))}
          {typing && (
            <motion.div
              key="typing"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              <Typing />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 bg-[#1f2c34] px-3 pt-2 pb-[10%] text-white/60">
        <Plus className="h-5 w-5 shrink-0" />
        <span className="flex-1 rounded-full bg-[#2a3942] px-3 py-1.5 text-[12px] text-white/35">הודעה</span>
        <Camera className="h-5 w-5 shrink-0" />
        <Mic className="h-5 w-5 shrink-0" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function Process() {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "-15% 0px" });
  const { shown, typing, step } = useChat(inView);

  // The phone straightens up as it scrolls in.
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });
  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, -7]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [10, 3]);

  return (
    <section id="process" className="relative scroll-mt-24 overflow-x-clip py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHead
            index="06"
            eyebrow="תהליך העבודה"
            title={
              <>
                תהליך עבודה <Gold>ב4 שלבים</Gold> פשוטים
              </>
            }
          />

          <ol className="mt-12 space-y-3">
            {STEPS.map((s, i) => {
              const on = i === step;
              const done = i < step;
              return (
                <BlurFade as="li" key={s.title} inView delay={0.08 * i}>
                  <div
                    className={cn(
                      "relative flex gap-5 overflow-hidden rounded-3xl border p-5 transition-all duration-500 md:p-6",
                      on ? "border-gold/40 bg-gold/[0.07]" : "border-line"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-full font-mono text-lg font-black transition-all duration-500",
                        on || done ? "gold-fill text-stone-950" : "border border-line-strong text-foreground/50"
                      )}
                    >
                      {done ? <CheckCheck className="h-5 w-5" /> : i + 1}
                    </span>
                    <div>
                      <h3
                        className={cn(
                          "text-xl font-extrabold transition-colors duration-500 md:text-2xl",
                          !on && !done && "text-foreground/70"
                        )}
                      >
                        {s.title}
                      </h3>
                      <p className="mt-1.5 max-w-md leading-relaxed text-foreground/60">{s.desc}</p>
                    </div>
                    {on && (
                      <motion.span
                        layoutId="step-bar"
                        className="gold-fill absolute inset-y-4 start-0 w-1 rounded-full"
                        aria-hidden
                      />
                    )}
                  </div>
                </BlurFade>
              );
            })}
          </ol>
        </div>

        {/* The phone — Magic UI iPhone with a live WhatsApp chat on screen */}
        <div
          ref={stage}
          className="relative mx-auto w-full max-w-[18rem] [perspective:1400px] md:max-w-[21rem]"
          aria-hidden
        >
          <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-[radial-gradient(closest-side,rgba(224,179,74,0.2),transparent)] blur-2xl" />
          <motion.div style={{ rotateY, rotateX }} className="[transform-style:preserve-3d]">
            <Iphone className="drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]">
              <WhatsAppScreen shown={shown} typing={typing} />
            </Iphone>
          </motion.div>
          <div className="mx-auto mt-6 h-5 w-3/4 rounded-[100%] bg-black/70 blur-xl" />
        </div>
      </div>
    </section>
  );
}
