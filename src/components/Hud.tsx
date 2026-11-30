export function Corners({ className = "border-accent" }: { className?: string }) {
  const base = `pointer-events-none absolute h-3 w-3 ${className}`;
  return (
    <>
      <span aria-hidden className={`${base} left-0 top-0 border-l-2 border-t-2`} />
      <span aria-hidden className={`${base} right-0 top-0 border-r-2 border-t-2`} />
      <span aria-hidden className={`${base} bottom-0 left-0 border-b-2 border-l-2`} />
      <span aria-hidden className={`${base} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  );
}

const beat = "h40 l8 -6 l6 6 h10 l5 10 l7 -58 l7 70 l6 -22 h12 l10 -10 l10 10 h40";
const ecgPath = `M0 60 ${Array.from({ length: 8 }, () => beat).join(" ")}`;

export function Ecg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden className={className}>
      <path d={ecgPath} fill="none" stroke="rgba(212,255,0,0.12)" strokeWidth="2" />
      <path
        d={ecgPath}
        fill="none"
        stroke="#d4ff00"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="220 980"
        className="animate-ecg drop-shadow-[0_0_6px_#d4ff00]"
      />
    </svg>
  );
}
