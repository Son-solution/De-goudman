import { LOGO_H, LOGO_PATH, LOGO_W } from "./logo-path";

/** Het originele logo, ongewijzigd in vorm, letter, verhouding en kleur. */
export function Logo({ className, title = "De Goudman" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className={className} role="img" aria-label={title}>
      <path d={LOGO_PATH} fill="#C5A550" fillRule="evenodd" />
    </svg>
  );
}
