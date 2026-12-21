"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { NAV_ITEMS, OFFICE_PHONE, OFFICE_PHONE_TEL, WHATSAPP_LINK } from "./content";
import { WhatsappIcon } from "./icons";
import { GoldFlow } from "./Gold";

export default function Header() {
  const [active, setActive] = useState<string>("top");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll-spy: the last section whose top passed the header line wins.
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.scrollY + 140;
      let current: string = NAV_ITEMS[0].id;
      for (const s of sections) {
        if (s.getBoundingClientRect().top + window.scrollY <= line) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <ScrollProgress className="top-0 z-[70] h-[2px] bg-gradient-to-l from-gold-light via-gold to-ember" />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full border px-2 py-2 transition-all duration-500 sm:gap-4 sm:px-3 md:px-4",
            scrolled
              ? "border-line-strong bg-ink-1/70 shadow-2xl shadow-black/40 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          )}
        >
          <a
            href="#top"
            onClick={go("top")}
            className="flex min-w-0 items-center ps-2"
            aria-label="דרייב אין, לראש הדף"
          >
            <Image
              src="/images/logo-light.png"
              alt="Drive In ס.ע"
              width={1132}
              height={261}
              className="h-5 w-auto sm:h-6 md:h-7"
              preload
            />
          </a>

          <nav aria-label="ניווט ראשי" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[15px] font-medium">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="relative">
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative z-10 block rounded-full px-4 py-2 transition-colors",
                        isActive ? "text-background" : "text-foreground/70 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </a>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="gold-fill absolute inset-0 rounded-full"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="וואטסאפ"
              className="hidden h-10 w-10 place-items-center rounded-full border border-line-strong text-foreground/80 transition hover:border-[#25D366] hover:text-[#25D366] md:grid"
            >
              <WhatsappIcon className="h-[18px] w-[18px]" />
            </a>
            <ShimmerButton
              href={`tel:${OFFICE_PHONE_TEL}`}
              aria-label={`טלפון משרד: ${OFFICE_PHONE}`}
              shimmerColor="#fff6dc"
              shimmerSize="0.08em"
              background="linear-gradient(90deg,#E0B34A,#F7D774 50%,#E0B34A)"
              className="gap-2 py-1.5 ps-1.5 pe-3 text-[13px] font-bold text-stone-950 shadow-lg shadow-gold/20 sm:pe-4 sm:text-sm"
            >
              <span className="call-pulse relative grid h-7 w-7 place-items-center rounded-full bg-stone-950 text-gold-light">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span dir="ltr" className="relative tracking-wide">
                {OFFICE_PHONE}
              </span>
            </ShimmerButton>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="פתיחת תפריט"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-foreground lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="תפריט"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-background/95 px-6 pt-5 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Image
                src="/images/logo-light.png"
                alt="Drive In ס.ע"
                width={1132}
                height={261}
                className="h-6 w-auto"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="סגירת תפריט"
                autoFocus
                className="grid h-11 w-11 place-items-center rounded-full border border-line-strong"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="ניווט ראשי" className="mt-12 flex-1">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      className="flex items-baseline gap-4 border-b border-line py-4 text-3xl font-extrabold"
                    >
                      <span className="font-mono text-xs text-gold" dir="ltr">
                        0{i + 1}
                      </span>
                      {active === item.id ? <GoldFlow>{item.label}</GoldFlow> : <span>{item.label}</span>}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 font-bold text-white"
              >
                <WhatsappIcon className="h-5 w-5" /> וואטסאפ
              </a>
              <a
                href={`tel:${OFFICE_PHONE_TEL}`}
                className="gold-fill flex items-center justify-center gap-2 rounded-2xl py-4 font-bold text-stone-950"
              >
                <Phone className="h-5 w-5" /> חייגו
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
