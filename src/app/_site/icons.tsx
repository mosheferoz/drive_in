import type { SVGProps } from "react";
import {
  Banknote,
  Clock3,
  Globe2,
  Map as MapIcon,
  ShieldCheck,
} from "lucide-react";
import type { FeatureKey, ServiceKey } from "./content";

type P = SVGProps<SVGSVGElement>;

/** Official WhatsApp glyph. */
export function WhatsappIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.555-5.338 11.89-11.893 11.89a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.518 5.275l-.999 3.648 3.97-1.042zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}

/* Vehicle line icons — drawn for this site, one gold stroke each. */

function Line({ children, ...props }: P) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

const GOLD = "var(--brand-gold-light)";

export const ServiceIcon: Record<ServiceKey, (p: P) => React.ReactElement> = {
  car: (p) => (
    <Line {...p}>
      <path d="M8 40v-8l6-12h28l8 12h4a2 2 0 0 1 2 2v6h-4" />
      <circle cx="18" cy="42" r="5" />
      <circle cx="46" cy="42" r="5" />
      <path d="M23 42h18" />
      <path d="M16 30h36" />
      <path d="M30 20l-3 6 5-1-3 6" stroke={GOLD} />
    </Line>
  ),
  truck: (p) => (
    <Line {...p}>
      <rect x="4" y="20" width="32" height="22" rx="2" />
      <path d="M36 28h12l8 8v6H36z" />
      <circle cx="16" cy="48" r="4" />
      <circle cx="46" cy="48" r="4" />
      <path d="M10 28h20" stroke={GOLD} />
    </Line>
  ),
  van: (p) => (
    <Line {...p}>
      <path d="M4 42V18a2 2 0 0 1 2-2h28v26" />
      <path d="M34 22h12l10 12v8H34" />
      <circle cx="16" cy="46" r="4" />
      <circle cx="46" cy="46" r="4" />
      <path d="M40 26h6l4 6h-10z" stroke={GOLD} />
    </Line>
  ),
  moto: (p) => (
    <Line {...p}>
      <circle cx="14" cy="44" r="8" />
      <circle cx="50" cy="44" r="8" />
      <path d="M22 44l8-14h12l-4-8" />
      <path d="M30 30l-6-8h8" stroke={GOLD} />
      <path d="M42 30l8 14" />
    </Line>
  ),
  scrap: (p) => (
    <Line {...p}>
      <path d="M10 50h44" />
      <path d="M16 50V36l8-6h16l8 10v10" />
      <path d="M24 30V18a4 4 0 0 1 4-4" />
      <path d="M28 14l6-4 4 6" stroke={GOLD} />
      <path d="M22 50V40h20v10" />
    </Line>
  ),
};

export function WreckerIcon(p: P) {
  return (
    <Line {...p}>
      <path d="M4 44h36V28h10l8 8v8h-4" />
      <circle cx="14" cy="48" r="4" />
      <circle cx="50" cy="48" r="4" />
      <path d="M40 28h-6v8h16" />
      <path d="M22 28v8" stroke={GOLD} />
      <path d="M30 20l10-6" />
      <path d="M40 14l4 4" />
    </Line>
  );
}

export const FeatureIcon: Record<FeatureKey, (p: P) => React.ReactElement> = {
  clock: (p) => <Clock3 strokeWidth={1.5} {...p} />,
  wrecker: (p) => <WreckerIcon {...p} />,
  map: (p) => <MapIcon strokeWidth={1.5} {...p} />,
  cash: (p) => <Banknote strokeWidth={1.5} {...p} />,
  shield: (p) => <ShieldCheck strokeWidth={1.5} {...p} />,
  globe: (p) => <Globe2 strokeWidth={1.5} {...p} />,
};
