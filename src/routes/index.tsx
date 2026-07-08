import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useInView, useMotionValue, animate } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Code2, Palette, Share2, Image as ImageIcon,
  Sparkles, TrendingUp, Layers, Search, Zap, Rocket, Cpu, Wallet, Target,
  Star, MessageCircle, Plus, Minus, Check, X,
  MousePointer2, Globe, Smartphone, Send, User, Mail, Phone
} from "lucide-react";
import india1 from "@/assets/india-1.jpg";
import india2 from "@/assets/india-2.jpg";
import india3 from "@/assets/india-3.jpg";
import india4 from "@/assets/india-4.jpg";
import india5 from "@/assets/india-5.jpg";
import heroWebsite from "@/assets/hero-website.jpg";
import heroMobile from "@/assets/hero-mobile.jpg";
import heroSocial from "@/assets/hero-social.jpg";
import heroAi from "@/assets/hero-ai.jpg";
import heroPoster from "@/assets/hero-poster.jpg";
import processDiscovery from "@/assets/process-discovery.jpg";
import processResearch from "@/assets/process-research.jpg";
import processDesign from "@/assets/process-design.jpg";
import processDevelopment from "@/assets/process-development.jpg";
import processTesting from "@/assets/process-testing.jpg";
import processLaunch from "@/assets/process-launch.jpg";
import processGrowth from "@/assets/process-growth.jpg";

const Instagram = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const Linkedin = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const Facebook = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:title", content: "Pripple — Build. Grow. Dominate Digital." },
      { property: "og:description", content: "A digital creative studio crafting websites, brands, social, and AI-powered experiences." },
    ],
  }),
  component: PrippleHome,
});

/* ---------------------------------- utils --------------------------------- */
const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, y = 24 }: { children: React.ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------- Cursor --------------------------------- */
function CursorGlow() {
  const x = useSpring(0, { stiffness: 200, damping: 30, mass: 0.4 });
  const y = useSpring(0, { stiffness: 200, damping: 30, mass: 0.4 });
  useEffect(() => {
    const h = (e: MouseEvent) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[400px] w-[400px] rounded-full md:block"
      style={{ x, y, background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)" }}
    />
  );
}

/* ---------------------------- Scroll progress ---------------------------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-primary"
      style={{ scaleX: w }}
    />
  );
}

/* --------------------------------- Navbar --------------------------------- */
const NAV = ["Home", "Services", "Portfolio", "Process", "About", "Testimonials", "Contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    h(); window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-border/60" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-20 lg:px-10">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-background text-xs font-bold">P</span>
          <span className="text-display text-lg tracking-tight">PRIPPLE</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="group relative text-sm text-foreground/70 transition hover:text-foreground">
              {n}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-magnetic hidden items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:shadow-[0_10px_30px_-10px_var(--primary)] hover:-translate-y-0.5 lg:inline-flex">
            Let's Build <ArrowRight className="h-4 w-4" />
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden" aria-label="Menu">
            <div className="flex h-9 w-9 flex-col items-center justify-center gap-1.5">
              <span className={`h-px w-5 bg-foreground transition ${open ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-foreground transition ${open ? "-translate-y-0.5 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-border/60 lg:hidden">
            <div className="flex flex-col gap-4 px-6 py-6">
              {NAV.map((n) => (
                <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-lg font-medium">{n}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background">Let's Build <ArrowRight className="h-4 w-4" /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* --------------------------------- Hero --------------------------------- */
function Particles() {
  const dots = Array.from({ length: 40 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 2 + Math.random() * 4;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-primary/40"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `-${Math.random() * 20}px`,
              width: size, height: size,
              animation: `particle ${10 + Math.random() * 20}s linear ${Math.random() * 10}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

function FloatingMockups() {
  const cards = [
    { icon: Globe, label: "Website", img: heroWebsite, cls: "top-0 left-8 w-56 h-64", delay: 0 },
    { icon: Smartphone, label: "Mobile App", img: heroMobile, cls: "top-24 right-0 w-48 h-56", delay: 0.8 },
    { icon: Share2, label: "Social", img: heroSocial, cls: "bottom-6 left-0 w-52 h-40", delay: 1.6 },
    { icon: Sparkles, label: "AI Video", img: heroAi, cls: "bottom-0 right-12 w-44 h-48", delay: 2.4 },
    { icon: Palette, label: "Poster", img: heroPoster, cls: "top-40 left-40 w-40 h-40", delay: 1.2 },
  ];
  return (
    <>
      {/* Desktop floating cards */}
      <div className="relative hidden h-[560px] w-full lg:block">
        {cards.map(({ icon: Icon, label, img, cls, delay }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 60, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -3 : 3 }}
            transition={{ duration: 1, ease, delay: 0.4 + i * 0.15 }}
            className={`absolute ${cls}`}
          >
            <div className="floaty h-full w-full" style={{ animationDelay: `${delay}s` }}>
              <div className="glass relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-5 shadow-[var(--shadow-elegant)]">
                <img
                  src={img}
                  alt={`${label} preview`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-background/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
                <div className="relative flex items-center justify-between">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-foreground text-background">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="relative">
                  <div className="h-1.5 w-3/4 rounded-full bg-foreground/20" />
                  <div className="mt-2 h-1.5 w-1/2 rounded-full bg-foreground/20" />
                  <p className="mt-4 text-xs font-medium tracking-wider uppercase text-foreground/90">{label}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile / tablet image mosaic box */}
      <div className="mt-10 block lg:hidden">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.8 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3"
        >
          {cards.map(({ icon: Icon, label, img }, i) => (
            <motion.div
              key={`mobile-${label}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease, delay: 0.9 + i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[var(--shadow-elegant)] ${i === 0 ? "col-span-2 row-span-2 sm:col-span-2 sm:row-span-2" : "aspect-square"}`}
            >
              <img
                src={img}
                alt={`${label} preview`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-background">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-xs font-medium tracking-wider uppercase text-foreground/90">{label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden pt-32" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0" aria-hidden>
        <div className="blob absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="blob absolute right-0 top-60 h-[500px] w-[500px] rounded-full bg-primary/15 blur-3xl" style={{ animationDelay: "5s" }} />
      </div>
      <Particles />
      <motion.div style={{ y, opacity }} className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-24 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Now booking Q1 2026 launches
            </span>
          </Reveal>
          <h1 className="text-display mt-8 text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[6.5rem]">
            {["Build.", "Grow.", "Dominate Digital."].map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.15 }}
                className="block"
              >
                {i === 2 ? (
                  <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">{w}</span>
                ) : w}
              </motion.span>
            ))}
          </h1>
          <Reveal delay={0.6}>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Pripple transforms ideas into beautiful websites, engaging social media, AI-powered content, and high-converting digital experiences.
            </p>
          </Reveal>
          <Reveal delay={0.75}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn-magnetic group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)]">
                Start Your Project
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a href="#portfolio" className="btn-magnetic inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/60 px-7 py-4 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:border-foreground/40">
                View Portfolio
              </a>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <FloatingMockups />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground"
      >
        <div className="flex flex-col items-center gap-2">
          <MousePointer2 className="h-4 w-4" />
          <span className="tracking-[0.3em]">SCROLL</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="h-8 w-px bg-foreground/30" />
        </div>
      </motion.div>
    </section>
  );
}

/* --------------------------------- Marquee -------------------------------- */
function Marquee() {
  const words = ["Websites", "Brand Identity", "AI Video", "Social Media", "SEO", "Motion", "UX", "E-commerce", "Posters"];
  const line = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-border/60 py-8">
      <div className="marquee flex w-max gap-16 whitespace-nowrap">
        {line.map((w, i) => (
          <span key={i} className="text-display text-4xl text-foreground/40 md:text-6xl">
            {w} <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- Who we are ------------------------------ */
function CountUp({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration, ease: [0.22, 1, 0.36, 1] });
    const unsub = mv.on("change", (v) => setVal(v));
    return () => { controls.stop(); unsub(); };
  }, [inView, to, duration, mv]);
  return <span ref={ref}>{Math.round(val)}{suffix}</span>;
}

function StatValue({ raw }: { raw: string }) {
  // Parse "50+", "100%", "24/7", "48h"
  if (raw === "24/7") return <><CountUp to={24} />/<CountUp to={7} /></>;
  const m = raw.match(/^(\d+)(.*)$/);
  if (!m) return <>{raw}</>;
  return <CountUp to={parseInt(m[1], 10)} suffix={m[2]} />;
}

function WhoWeAre() {
  const stats = [
    { k: "50+", v: "Projects Delivered" },
    { k: "100%", v: "Client Satisfaction" },
    { k: "24/7", v: "Dedicated Support" },
    { k: "48h", v: "Avg Response Time" },
  ];
  const collage = [
    { src: india1, alt: "Mumbai skyline at dusk", span: "col-span-2 row-span-2" },
    { src: india2, alt: "Indian creative studio", span: "col-span-2" },
    { src: india3, alt: "Designer sketching wireframes", span: "col-span-2" },
    { src: india4, alt: "Vibrant Indian textile", span: "col-span-2" },
    { src: india5, alt: "Modern Indian jali architecture", span: "col-span-2" },
  ];
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32 lg:px-10">
      <Reveal><span className="text-eyebrow">01 — Who we are</span></Reveal>
      <div className="mt-6 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal delay={0.05}>
            <h2 className="text-display text-5xl lg:text-7xl">
              We don't just build websites.<br />
              <span className="text-muted-foreground">We build </span>
              <span className="italic">digital brands.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.15}>
            <p className="text-lg text-muted-foreground">
              Pripple is a small studio of designers, developers, and storytellers obsessed with craft. We partner with founders and teams to ship digital experiences that feel inevitable — beautiful, fast, and built to convert.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Design", "Engineering", "Motion", "AI", "Growth"].map((t) => (
                <span key={t} className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.k} delay={i * 0.08}>
            <div className="border-t border-border pt-6">
              <div className="text-display text-5xl lg:text-6xl tabular-nums">
                <StatValue raw={s.k} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{s.v}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Animated collage */}
      <div className="mt-24 grid grid-cols-6 grid-rows-2 gap-4 h-[380px]">
        {collage.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: i * 0.1 }}
            className={`${c.span} group relative overflow-hidden rounded-3xl bg-surface`}
          >
            <img
              src={c.src}
              alt={c.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-foreground/20 via-transparent to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Services -------------------------------- */
const services = [
  { icon: Code2, title: "Website Development", desc: "Modern responsive websites built with the latest technologies." },
  { icon: Layers, title: "UI / UX Design", desc: "Beautiful user experiences designed to convert." },
  { icon: Share2, title: "Social Media Management", desc: "Content planning, posting, engagement, and branding." },
  { icon: ImageIcon, title: "Poster Design", desc: "Creative promotional graphics for every business." },
  { icon: Sparkles, title: "AI Video Creation", desc: "Realistic AI advertisements and promotional videos." },
  { icon: TrendingUp, title: "Affiliate Marketing", desc: "Product promotions engineered to generate revenue." },
  { icon: Palette, title: "Brand Identity", desc: "Logos, systems, color, and visual identity." },
  { icon: Search, title: "SEO Optimization", desc: "Rank higher on Google with technical SEO." },
];

function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-surface py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><span className="text-eyebrow">02 — Services</span></Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal delay={0.05}>
            <h2 className="text-display max-w-3xl text-5xl lg:text-6xl">Everything you need to launch, and keep momentum.</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-muted-foreground">Eight disciplines. One studio. Wired together to move your product forward every week.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition hover:shadow-[var(--shadow-elegant)]"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-500 group-hover:from-primary/10 group-hover:to-transparent" />
              <div className="mb-16 grid h-12 w-12 place-items-center rounded-2xl bg-foreground text-background transition group-hover:bg-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-display text-xl">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
              <ArrowUpRight className="absolute right-6 top-6 h-4 w-4 -translate-x-1 translate-y-1 opacity-0 transition group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Why Pripple ------------------------------- */
const whyItems = [
  { icon: Sparkles, title: "Creative Thinking", desc: "Ideas that separate you from the noise." },
  { icon: Cpu, title: "Modern Technologies", desc: "React, Next, TypeScript, Motion — the whole stack." },
  { icon: Rocket, title: "Fast Delivery", desc: "We ship weekly, not quarterly." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Premium quality without the agency bloat." },
  { icon: Target, title: "Business Focus", desc: "Every pixel tied to a business outcome." },
  { icon: Palette, title: "Premium Design", desc: "Details you feel before you notice." },
  { icon: Zap, title: "AI Powered Workflow", desc: "Automation that gives you 10× leverage." },
];

function WhyPripple() {
  return (
    <section className="relative overflow-hidden py-32 text-white" style={{ background: "var(--gradient-dark)" }}>
      <div className="absolute inset-0" aria-hidden>
        <div className="blob absolute left-1/4 top-20 h-96 w-96 rounded-full bg-primary/40 blur-3xl" />
        <div className="blob absolute right-10 bottom-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" style={{ animationDelay: "6s" }} />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><span className="text-eyebrow text-white/60">03 — Why Pripple</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-display mt-6 max-w-4xl text-5xl lg:text-7xl">A studio built for the way modern teams ship.</h2>
        </Reveal>

        <div className="mt-24 relative">
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />
          <div className="space-y-10">
            {whyItems.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease }}
                className={`relative grid grid-cols-[32px_1fr] gap-6 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[direction:rtl]" : ""}`}
              >
                <div className="relative flex md:justify-end md:[direction:ltr]">
                  <div className="absolute left-4 md:left-auto md:right-0 top-1 h-3 w-3 -translate-x-1/2 md:translate-x-[calc(50%+1px)] rounded-full bg-primary ring-4 ring-primary/20" />
                </div>
                <div className="md:[direction:ltr]">
                  <div className="glass-dark inline-flex max-w-md rounded-3xl p-6">
                    <div className="mr-4 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-display text-xl">{title}</h3>
                      <p className="mt-1 text-sm text-white/70">{desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Process -------------------------------- */
const steps = [
  { title: "Discovery", img: processDiscovery, alt: "Discovery workshop with sticky notes" },
  { title: "Research", img: processResearch, alt: "Market research dashboards and analytics" },
  { title: "Design", img: processDesign, alt: "UI UX wireframes and design system" },
  { title: "Development", img: processDevelopment, alt: "Code and development workspace" },
  { title: "Testing", img: processTesting, alt: "Quality assurance across devices" },
  { title: "Launch", img: processLaunch, alt: "Product launch celebration" },
  { title: "Growth", img: processGrowth, alt: "Business growth analytics" },
];

function Process() {
  return (
    <section id="process" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><span className="text-eyebrow">04 — Process</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-display mt-6 max-w-3xl text-5xl lg:text-6xl">Seven steps. One relentless standard.</h2>
        </Reveal>
      </div>

      <div className="mt-20 overflow-x-auto pb-4">
        <div className="relative mx-auto flex min-w-max items-center gap-4 px-6 lg:px-10">
          {steps.map(({ title, img, alt }, i) => (
            <div key={title} className="flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                className="group relative h-80 w-60 shrink-0 overflow-hidden rounded-3xl border border-border bg-card"
              >
                <img
                  src={img}
                  alt={alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 transition duration-500 group-hover:from-primary/15" />
                <div className="relative flex h-full flex-col justify-end p-6">
                  <div className="text-eyebrow">Step {String(i + 1).padStart(2, "0")}</div>
                  <h3 className="text-display mt-2 text-2xl">{title}</h3>
                  <div className="mt-3 h-px w-8 bg-primary" />
                </div>
              </motion.div>
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 + 0.2 }}
                  className="h-px w-8 origin-left bg-border md:w-12"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Portfolio ------------------------------- */
import proj1 from "@/assets/proj-1.jpg";
import proj2 from "@/assets/proj-2.jpg";
import proj3 from "@/assets/proj-3.jpg";
import proj4 from "@/assets/proj-4.jpg";
import proj5 from "@/assets/proj-5.jpg";
import proj6 from "@/assets/proj-6.jpg";
import proj7 from "@/assets/proj-7.jpg";

const projects = [
  { title: "Aurora — Restaurant", tag: "Website", img: proj1 },
  { title: "Vellum — Portfolio", tag: "Website", img: proj2 },
  { title: "Norther — Business Site", tag: "Website", img: proj3 },
  { title: "Kindred — Ecommerce", tag: "Website", img: proj4 },
  { title: "Halo — Social Campaign", tag: "Social", img: proj5 },
  { title: "Ember — Poster Series", tag: "Design", img: proj6 },
  { title: "Nova — AI Ad Reel", tag: "AI Video", img: proj7 },
];

function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-surface py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><span className="text-eyebrow">05 — Featured work</span></Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal delay={0.05}>
            <h2 className="text-display max-w-3xl text-5xl lg:text-6xl">Selected work from the past 12 months.</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <a href="#contact" className="text-sm underline underline-offset-4">Request full case studies →</a>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-6">
          {projects.map((p, i) => {
            const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-2"];
            return (
              <motion.a
                key={p.title}
                href="#contact"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group relative aspect-[4/3] overflow-hidden rounded-3xl ${spans[i]}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                  <div className="translate-y-2 opacity-90 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur">{p.tag}</span>
                    <h3 className="text-display mt-4 text-3xl lg:text-4xl">{p.title}</h3>
                    <div className="mt-4 flex items-center gap-2 text-sm">
                      View project <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Comparison ------------------------------- */
function Comparison() {
  const rows = ["Modern UI", "Speed", "Animation", "SEO", "Responsiveness", "Branding", "Conversion Rate"];
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      <Reveal><span className="text-eyebrow">06 — The difference</span></Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-display mt-6 max-w-3xl text-5xl lg:text-6xl">Why our designs stand out.</h2>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-10">
            <p className="text-sm text-muted-foreground">Traditional Agency</p>
            <h3 className="text-display mt-2 text-3xl text-muted-foreground">Templated, slow, generic.</h3>
            <ul className="mt-8 space-y-4">
              {rows.map((r) => (
                <li key={r} className="flex items-center justify-between border-b border-border/60 pb-3 text-sm text-muted-foreground">
                  <span>{r}</span>
                  <X className="h-4 w-4" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl bg-foreground p-10 text-background shadow-[var(--shadow-elegant)]">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/40 blur-3xl" />
            <p className="text-eyebrow text-background/60">Pripple</p>
            <h3 className="text-display mt-2 text-3xl">Bespoke, fast, and built to convert.</h3>
            <ul className="mt-8 space-y-4">
              {rows.map((r) => (
                <li key={r} className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
                  <span>{r}</span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */
const testimonials = [
  { name: "Ayesha Rahman", role: "Founder, Bloomkart", quote: "Pripple didn't just design a website — they gave our brand a voice. Conversions doubled in 6 weeks." },
  { name: "Daniel Osei", role: "CMO, Northerly", quote: "Every deliverable felt premium. The team ships faster than any agency we've hired." },
  { name: "Priya Menon", role: "Founder, Halo Studio", quote: "The AI video ads exceeded expectations. Watching our engagement climb weekly felt unreal." },
  { name: "Marcus Vale", role: "CEO, Vellum", quote: "Rare to find a studio that cares about the details this much. Worth every rupee." },
];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="testimonials" className="relative overflow-hidden bg-surface py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal><span className="text-eyebrow">07 — Testimonials</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-display mt-6 max-w-3xl text-5xl lg:text-6xl">Trusted by teams that ship.</h2>
        </Reveal>

        <div className="relative mt-20 h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease }}
              className="glass absolute inset-0 flex flex-col justify-between rounded-3xl p-10 shadow-[var(--shadow-glass)] md:p-14"
            >
              <div>
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-display mt-8 text-3xl leading-tight md:text-4xl">"{testimonials[idx].quote}"</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-foreground text-sm font-semibold text-white">
                  {testimonials[idx].name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="font-medium">{testimonials[idx].name}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[idx].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-foreground" : "w-1.5 bg-foreground/30"}`} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ---------------------------------- */
const faqs = [
  { q: "How long does a website take to build?", a: "Most launches ship in 3–6 weeks depending on scope. We share weekly milestones so you always know what's next." },
  { q: "Do you handle hosting and maintenance?", a: "Yes. We can host on our premium infrastructure and offer monthly care plans for updates, backups, and performance." },
  { q: "Can you redesign an existing website?", a: "Absolutely. Redesigns are our sweet spot — we preserve what works and elevate everything around it." },
  { q: "Do you create AI advertisements?", a: "Yes. We produce realistic AI video ads, voiceovers, and creative variants ready for paid distribution." },
  { q: "What's the investment range?", a: "Websites start around $2.5k. Full brand and product engagements scale from there — always transparent, always scoped." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-5xl px-6 py-32 lg:px-10">
      <Reveal><span className="text-eyebrow">08 — FAQ</span></Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-display mt-6 text-5xl lg:text-6xl">Questions, answered.</h2>
      </Reveal>
      <div className="mt-16 divide-y divide-border border-y border-border">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-display text-lg md:text-xl">{f.q}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 text-muted-foreground">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------- CTA ----------------------------------- */
function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-32 text-white" style={{ background: "var(--gradient-dark)" }}>
      <div className="absolute inset-0" aria-hidden>
        <div className="blob absolute left-1/3 top-10 h-[500px] w-[500px] rounded-full bg-primary/40 blur-3xl" />
        <div className="blob absolute right-10 bottom-0 h-96 w-96 rounded-full bg-primary/30 blur-3xl" style={{ animationDelay: "4s" }} />
      </div>
      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal><span className="text-eyebrow text-white/60">09 — Let's build</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-display mt-8 text-6xl leading-[0.95] md:text-8xl">
            Let's build something<br />
            <span className="italic bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">extraordinary.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-white/70">
            Whether you're launching a startup, growing a business, or creating your next big idea — Pripple is your creative partner.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="mailto:support@pripple.in" className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)]">
              Get Started <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => window.dispatchEvent(new Event("pripple:open-consult"))}
              className="btn-magnetic inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:border-white/40"
            >
              Book a Free Consultation
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Footer --------------------------------- */
function Footer() {
  return (
    <footer className="bg-[oklch(0.09_0_0)] text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-black text-xs font-bold">P</span>
              <span className="text-display text-xl text-white">PRIPPLE</span>
            </div>
            <p className="mt-6 max-w-sm text-sm text-white/60">
              A digital creative studio building beautiful websites, brands, social media, and AI-powered experiences that convert.
            </p>
            <div className="mt-8 flex gap-3">
              {[Instagram, Linkedin, Facebook, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-eyebrow text-white/50">Quick Links</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Services", "Portfolio", "Process", "About", "Contact"].map((l) => (
                <li key={l}><a className="hover:text-white" href={`#${l.toLowerCase()}`}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-eyebrow text-white/50">Get in touch</p>
            <a href="mailto:hello@pripple.studio" className="text-display mt-6 block text-2xl text-white">support@pripple.in</a>
            <p className="mt-2 text-sm text-white/60">Booking Q1 2026 launches</p>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row">
          <p>© 2026 Pripple. All Rights Reserved.</p>
          <p>Crafted with obsession in the digital wild.</p>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------- Loading screen ------------------------------ */
function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    // Always clear any stale scroll lock and start from the very top.
    document.body.style.overflow = "";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const t = setTimeout(() => setDone(true), 1200);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);
  useEffect(() => {
    if (!done) return;
    // Clear any URL hash so the browser doesn't jump to a section
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    // Force landing at the top after the loader exits
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }} transition={{ duration: 0.9, ease }}
          className="fixed inset-0 z-[100] grid place-items-center bg-foreground text-background"
        >
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="text-display text-4xl md:text-6xl">
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease }} className="inline-block">PRIPPLE</motion.span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------ Consultation Modal (Web3Forms) ----------------- */
// TODO: paste your Web3Forms access key here (get one free at https://web3forms.com)
const WEB3FORMS_ACCESS_KEY = "ce62a8e4-74aa-4894-965f-cb7fe6b2927f";

function ConsultationModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const openHandler = () => { setOpen(true); setStatus("idle"); };
    window.addEventListener("pripple:open-consult", openHandler);
    return () => window.removeEventListener("pripple:open-consult", openHandler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending"); setErrorMsg("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.append("access_key", WEB3FORMS_ACCESS_KEY);
    fd.append("subject", "New Pripple Consultation Request");
    fd.append("from_name", "Pripple Website");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const json = await res.json();
      if (json.success) { setStatus("success"); form.reset(); }
      else { setStatus("error"); setErrorMsg(json.message || "Something went wrong."); }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Network error.");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="consult-modal"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 shadow-[var(--shadow-elegant)]"
            style={{ background: "var(--gradient-dark)" }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/40 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />

            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative p-8 text-white md:p-10">
              <span className="text-eyebrow text-white/60">Free consultation</span>
              <h3 className="text-display mt-3 text-3xl md:text-4xl">
                Let's talk about your <span className="italic bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">project.</span>
              </h3>
              <p className="mt-2 text-sm text-white/60">
                Tell us a little about you. We'll reply within 24 hours.
              </p>

              {status === "success" ? (
                <div className="mt-8 rounded-2xl border border-primary/40 bg-primary/15 p-6 text-center backdrop-blur">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="text-display text-xl">Message received.</p>
                  <p className="mt-2 text-sm text-white/70">We'll be in touch shortly.</p>
                  <button onClick={() => setOpen(false)} className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black">Close</button>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-8 space-y-4">
                  <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input required name="name" type="text" placeholder="Your name"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none backdrop-blur transition focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input required name="email" type="email" placeholder="support@pripple.in"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none backdrop-blur transition focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input name="phone" type="tel" placeholder="Phone (optional)"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none backdrop-blur transition focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <select name="service" defaultValue=""
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white outline-none backdrop-blur transition focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/30 [&>option]:bg-neutral-900">
                    <option value="" disabled>What do you need help with?</option>
                    <option>Website Development</option>
                    <option>UI / UX Design</option>
                    <option>Brand Identity</option>
                    <option>Social Media Management</option>
                    <option>AI Video Creation</option>
                    <option>SEO Optimization</option>
                    <option>Something else</option>
                  </select>
                  <textarea required name="message" rows={4} placeholder="Tell us about your project…"
                    className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 outline-none backdrop-blur transition focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/30" />

                  {status === "error" && (<p className="text-xs text-red-300">{errorMsg || "Couldn't send. Please try again."}</p>)}

                  <button type="submit" disabled={status === "sending"}
                    className="btn-magnetic mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)] disabled:opacity-60">
                    {status === "sending" ? "Sending…" : <>Send request <Send className="h-4 w-4" /></>}
                  </button>
                  <p className="text-center text-xs text-white/50">We reply within 24 hours. Your info stays private.</p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------------------------- Page ---------------------------------- */
function PrippleHome() {
  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <LoadingScreen />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <WhoWeAre />
        <Services />
        <WhyPripple />
        <Process />
        <Portfolio />
        <Comparison />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <ConsultationModal />
    </div>
  );
}
