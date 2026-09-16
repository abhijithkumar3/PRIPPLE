import type { ReactNode } from "react";

export function RippleMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 46 30" fill="none" aria-hidden="true">
      <ellipse cx="23" cy="15" rx="19" ry="11" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="23" cy="15" rx="12" ry="7" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="23" cy="15" rx="4" ry="2.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ScribbleArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 40" fill="none" aria-hidden="true">
      <path d="M4 8c18 1 24 22 50 22 12 0 21-5 29-13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="m72 17 12-1-3 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DoodleIcon({ type }: { type: "brand" | "design" | "digital" | "content" | "growth" }) {
  const drawings: Record<typeof type, ReactNode> = {
    brand: <><path d="m19 51 29-29 8 8-29 29-12 4 4-12Z"/><path d="m44 26 8 8M51 53h20M55 43h16"/></>,
    design: <><rect x="15" y="16" width="55" height="43" rx="2"/><path d="M23 25h39M23 34h16M23 43h30M23 51h21"/><circle cx="60" cy="46" r="5"/></>,
    digital: <><rect x="12" y="14" width="60" height="43" rx="2"/><path d="M5 63h74M32 57l-3 6M52 57l3 6M21 24h42M21 31h20M21 39h31"/></>,
    content: <><path d="M14 29h58v35H14zM28 29l5-9h20l5 9"/><circle cx="43" cy="46" r="11"/><path d="M65 35h1"/></>,
    growth: <><path d="M43 70V24M42 37c-12 0-18-7-18-16 12 0 18 7 18 16ZM44 49c12 0 18-7 18-16-12 0-18 7-18 16Z"/><path d="M25 70h37M20 62c7-5 13-5 20 0 7-5 13-5 20 0"/></>,
  };
  return <svg viewBox="0 0 84 84" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[type]}</svg>;
}

export function StepSketch({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      {step === 1 && <><path d="M15 20h62v37H42L27 70l4-13H15z"/><path d="M31 31h31M31 40h21"/><path d="M81 33h25v24H93l-8 8 2-8h-6z"/></>}
      {step === 2 && <><path d="M44 57c-13-8-16-28-4-38 13-11 34-2 34 16 0 10-6 17-13 22"/><path d="M45 65h16M47 72h12M54 18v-8M28 25l-7-5M80 25l7-5"/><path d="m48 39 5 7 9-15"/></>}
      {step === 3 && <><path d="M12 62 35 43l18 14 23-25 31 30"/><circle cx="35" cy="34" r="8"/><circle cx="76" cy="22" r="8"/><path d="M35 42v12M76 30v12M22 72h75"/></>}
      {step === 4 && <><rect x="20" y="14" width="76" height="58"/><path d="m29 54 14-18 13 12 22-25M30 63h50"/><path d="m75 49 22-22 7 7-22 22-12 4 5-11Z"/></>}
      {step === 5 && <><path d="M60 10c19 14 25 33 18 54L61 77 44 64c-6-21-1-40 16-54Z"/><circle cx="61" cy="35" r="8"/><path d="m45 56-13 7 12 4M77 56l13 7-12 4M55 77l6 9 6-9"/></>}
      {step === 6 && <><circle cx="60" cy="46" r="7"/><ellipse cx="60" cy="46" rx="20" ry="13"/><ellipse cx="60" cy="46" rx="37" ry="25"/><ellipse cx="60" cy="46" rx="54" ry="37"/></>}
    </svg>
  );
}

export function PrincipleSketch({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 90 70" className="h-16 w-20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 && <><path d="M9 15h28v18H24v12h-15zM41 15h28v12h12v18H54V33H41z"/><path d="M24 45v12h30V45"/></>}
      {index === 1 && <><path d="M11 52c8-17 16-25 23-23 5 1 4 9-1 16M79 52C71 35 63 27 56 29c-5 1-4 9 1 16"/><circle cx="45" cy="27" r="12"/><path d="M39 27h12M45 21v12"/></>}
      {index === 2 && <><rect x="10" y="14" width="70" height="42"/><path d="m10 38 21-13 17 16 17-11 15 8M25 63h40"/><circle cx="65" cy="25" r="5"/></>}
      {index === 3 && <><circle cx="25" cy="21" r="8"/><circle cx="65" cy="21" r="8"/><path d="M10 60c2-19 7-28 15-28s14 9 16 28M49 60c2-19 8-28 16-28s13 9 15 28M35 46h20"/></>}
    </svg>
  );
}