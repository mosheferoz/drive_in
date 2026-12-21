"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ShineBorder } from "@/components/ui/shine-border";
import { OFFICE_PHONE, OFFICE_PHONE_TEL } from "./content";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjgzqwdb";

type Status = "idle" | "submitting" | "success" | "error";

const VEHICLES = [
  "רכב פרטי / שרידים",
  "משאית",
  "רכב מסחרי / טנדר",
  "אופנוע / קטנוע",
  "רכב לגריטה",
];

const field =
  "w-full rounded-2xl border border-line-strong bg-white/[0.03] px-4 py-3.5 text-base text-foreground placeholder:text-foreground/30 transition focus:border-gold/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-gold/10 focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [vehicle, setVehicle] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        setVehicle("");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-ink-1/90 p-7 shadow-2xl shadow-black/60 backdrop-blur-xl md:p-9">
      <ShineBorder shineColor={["#e0b34a", "#ff7a2f", "#f5dfa4"]} borderWidth={1.5} duration={12} />
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[460px] flex-col items-center justify-center text-center"
            role="status"
          >
            <span className="gold-fill grid h-20 w-20 place-items-center rounded-full text-stone-950 shadow-[0_0_60px] shadow-gold/40">
              <Check className="h-9 w-9" strokeWidth={2.5} />
            </span>
            <h3 className="mt-7 text-3xl font-black">תודה רבה!</h3>
            <p className="mt-3 max-w-xs leading-relaxed text-foreground/65">
              הפרטים התקבלו בהצלחה. נחזור אליכם תוך זמן קצר עם הצעת מחיר הוגנת.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-8 rounded-full border border-line-strong px-6 py-3 font-bold transition hover:border-gold/60"
            >
              שליחת פנייה נוספת
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <h3 className="text-2xl font-black">השאירו פרטים ונחזור אליכם</h3>
              <p className="mt-1 text-sm text-foreground/50">זה לוקח פחות מדקה.</p>
            </div>

            <input type="hidden" name="_subject" value="פנייה חדשה מאתר דרייב אין" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-foreground/80">
                  שם מלא *
                </label>
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="הזינו את שמכם" className={field} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-foreground/80">
                  טלפון *
                </label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="050-1234567" className={`${field} text-right`} />
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 block text-sm font-semibold text-foreground/80">סוג הרכב</legend>
              <div className="flex flex-wrap gap-2">
                {VEHICLES.map((v) => (
                  <label
                    key={v}
                    className="cursor-pointer rounded-full border border-line-strong px-4 py-2 text-sm font-semibold text-foreground/70 transition hover:border-gold/50 has-[:checked]:border-transparent has-[:checked]:bg-gold has-[:checked]:text-stone-950 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-light"
                  >
                    <input
                      type="radio"
                      name="vehicle"
                      value={v}
                      checked={vehicle === v}
                      onChange={() => setVehicle(v)}
                      className="sr-only"
                    />
                    {v}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground/80">
                פרטים נוספים
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="ספרו לנו על הרכב: יצרן, דגם, שנה, מצב..."
                className={`${field} resize-y`}
              />
            </div>

            <ShimmerButton
              type="submit"
              disabled={status === "submitting"}
              shimmerColor="#fff6dc"
              shimmerSize="0.08em"
              borderRadius="1rem"
              background="linear-gradient(90deg,#E0B34A,#F7D774 50%,#E0B34A)"
              className="group w-full gap-3 px-6 py-4 text-center text-base font-extrabold whitespace-normal text-stone-950 shadow-xl shadow-gold/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="relative flex items-center gap-3">
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> שולח...
                </>
              ) : (
                <>
                  שלחו פרטים ונחזור אליכם תוך זמן קצר
                  <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                </>
              )}
              </span>
            </ShimmerButton>

            {status === "error" && (
              <p role="alert" className="text-center text-sm font-semibold text-red-400">
                אירעה שגיאה בשליחה. נסו שוב או חייגו ישירות:{" "}
                <a href={`tel:${OFFICE_PHONE_TEL}`} className="underline" dir="ltr">
                  {OFFICE_PHONE}
                </a>
              </p>
            )}

            <p className="text-center text-xs text-foreground/45">
              או חייגו ישירות:{" "}
              <a href={`tel:${OFFICE_PHONE_TEL}`} className="font-bold text-gold-light" dir="ltr">
                {OFFICE_PHONE}
              </a>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
