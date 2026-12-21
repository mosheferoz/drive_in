import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, NAV_ITEMS, OFFICE_PHONE, OFFICE_PHONE_TEL, WHATSAPP_LINK } from "./content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-1">
      <div className="hazard h-1 opacity-70" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Image src="/images/logo-light.png" alt="Drive In ס.ע" width={1132} height={261} className="h-8 w-auto" />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-foreground/60">
            דרייב אין ס.ע בע״מ, הכתובת שלכם לקנייה ומכירה של שרידי רכבים משאיות, רכבים מסחריים
            ואופנועים לתיקון ולפירוק.
          </p>
          <p className="mt-4 text-xs text-foreground/40">
            פלטפורמה ייעודית לסוחרים, מוסכים, מפרקים ולקוחות פרטיים בארץ ובחו״ל.
          </p>
        </div>

        <nav aria-label="ניווט מהיר">
          <p className="mb-5 text-sm font-bold text-gold-light">ניווט מהיר</p>
          <ul className="space-y-2.5 text-sm text-foreground/65">
            {NAV_ITEMS.filter((n) => n.id !== "top").map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition hover:text-foreground">
                  {n.id === "about" ? "אודות החברה" : n.id === "process" ? "תהליך העבודה" : n.id === "faq" ? "שאלות ותשובות" : n.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/accessibility" className="transition hover:text-foreground">
                הצהרת נגישות
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="mb-5 text-sm font-bold text-gold-light">פרטי התקשרות</p>
          <ul className="space-y-2.5 text-sm text-foreground/65">
            <li>
              <a href={`tel:${OFFICE_PHONE_TEL}`} className="transition hover:text-foreground">
                טלפון משרד: <span dir="ltr">{OFFICE_PHONE}</span>
              </a>
            </li>
            <li>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="transition hover:text-foreground">
                וואטסאפ: <span dir="ltr">{OFFICE_PHONE}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="break-all transition hover:text-foreground">
                {EMAIL}
              </a>
            </li>
            <li>{ADDRESS}</li>
          </ul>
        </div>
      </div>

      {/* Giant wordmark */}
      <p
        className="text-outline pointer-events-none -mb-[0.18em] text-center text-[21vw] leading-none font-black tracking-tighter select-none"
        dir="ltr"
        aria-hidden
      >
        DRIVE IN
      </p>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-foreground/40 md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} דרייב אין ס.ע בע״מ. כל הזכויות שמורות.</p>
          <p>Drive In S.O LTD, קונים ומוכרים שרידי רכבים משאיות, מסחריות ואופנועים</p>
        </div>
      </div>
    </footer>
  );
}
