import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Menu, X } from "lucide-react";
import { DoodleIcon, PrincipleSketch, ScribbleArrow, StepSketch } from "@/components/pripple/Doodles";
import studioImage from "@/assets/pripple-studio.jpg";
import collectiveImage from "@/assets/pripple-collective.jpg";
import sunsetImage from "@/assets/pripple-sunset.jpg";
import problemImage from "@/assets/pripple-problem.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pripple — Creative Studio for Websites, Branding & Digital Experiences" },
      { name: "description", content: "Pripple is a collaborative creative studio creating websites, UI/UX experiences, brand identities, graphic design and AI-powered creative content for businesses worldwide." },
      { property: "og:title", content: "Pripple — Creative Studio for Websites, Branding & Digital Experiences" },
      { property: "og:description", content: "Pripple brings design, technology, content and ideas together to create brands, websites and digital experiences." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pripple.in/" },
      { property: "og:image", content: "https://pripple.in/logo.png" },
      { property: "og:image:alt", content: "Pripple creative studio logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Pripple — Creative Studio for Websites, Branding & Digital Experiences" },
      { name: "twitter:description", content: "Websites, UI/UX, branding, graphic design and AI-powered creative work by Pripple." },
      { name: "twitter:image", content: "https://pripple.in/logo.png" },
    ],
    links: [{ rel: "canonical", href: "https://pripple.in/" }],
  }),
  component: PripplePage,
});

const services = [
  { name: "Brand", icon: "brand" as const, copy: "Building identities that give businesses something people can recognize.", items: ["Logo systems", "Visual identity", "Brand direction", "Social identity"] },
  { name: "Design", icon: "design" as const, copy: "Turning ideas and problems into simple, useful experiences.", items: ["UI/UX", "Product design", "Web design", "Design systems"] },
  { name: "Digital", icon: "digital" as const, copy: "Designing and building digital experiences that actually work.", items: ["Websites", "Landing pages", "Web experiences", "Development"] },
  { name: "Content", icon: "content" as const, copy: "Making content that gives your brand something to say.", items: ["Social creatives", "Video", "AI-generated content", "Motion graphics"] },
  { name: "Growth", icon: "growth" as const, copy: "Creative support for businesses that want to communicate better.", items: ["Campaign creatives", "Social media", "Advertising creatives", "Content strategy"] },
];

const process = [
  ["Talk", "Tell us what's on your mind.", "You bring the idea, problem or goal."],
  ["Think", "We figure out what it needs.", "We understand the problem and choose the right skills."],
  ["Build", "The right people get together.", "Designers, creators and developers collaborate."],
  ["Refine", "We make it make sense.", "Feedback, iterations and thoughtful improvements."],
  ["Launch", "Put it into the world.", "The brand, website, content or experience goes live."],
  ["Ripple", "It travels further.", "One small circle becomes many waves."],
];

const principles = [
  ["Flexible", "Build the team around the project, not the other way around."],
  ["Collaborative", "Different perspectives meet before the final idea takes shape."],
  ["Practical", "Useful things first. Beautiful things that actually work."],
  ["Human", "Direct communication, honest conversations, fewer unnecessary layers."],
];

const projects = [
  { title: "Portfolio", kind: "Web design / Development", className: "work-blue" },
  { title: "Weather App", kind: "Social / Web", className: "work-yellow" },
  { title: "Delivr", kind: "Brand / Digital", className: "work-sage" },
  { title: "AI Creative Projects", kind: "AI / Video / Content", className: "work-terra" },
];

const faqs = [
  ["What exactly is Pripple?", "A creative collective that brings together independent specialists in design, technology, content and strategy around each project."],
  ["Who can work with Pripple?", "Founders, teams and organisations with an idea, a challenge or something meaningful to make."],
  ["What kind of projects do you take?", "Brand identities, websites, digital products, campaigns, content and projects that combine more than one of those."],
  ["Do you work with startups?", "Yes. We shape the team and scope around what the project truly needs at its current stage."],
  ["Can I hire Pripple for just a website?", "Absolutely. A project can be focused, or it can bring several capabilities together."],
  ["Can you handle design and development together?", "Yes. That is one of the advantages of building the right collective around the work."],
  ["How does pricing work?", "After an initial conversation, we shape a clear scope, team, timeline and project fee."],
  ["How do I start a project?", "Send a note about what you are making or trying to solve. It does not need to be a polished brief."],
];

function Logo() {
  return <a href="#top" className="group flex items-center" aria-label="Pripple home"><span className="font-display text-xl font-semibold tracking-normal">PRIPPLE</span></a>;
}

function PripplePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.querySelector("#top");
    if (!root || reducedMotion) return;

    const selectors = [
      ".section-label", ".section-title", ".section-copy", ".hand-note",
      ".taped-image", ".service-paper", ".chaos-sketch", ".process-step",
      ".principles-grid article", ".work-poster", ".text-link",
      ".collective-copy > *", ".collective-feature", ".collective-discipline",
      ".collective-project", ".impact-section .grid > *", ".faq-list details",
      ".contact-overlay > *", ".footer .page-shell > *",
    ];
    const elements = Array.from(root.querySelectorAll<HTMLElement>(selectors.join(",")));
    elements.forEach((element) => {
      element.classList.add("scroll-reveal");
      const parent = element.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter((child) => elements.includes(child as HTMLElement));
        element.style.setProperty("--reveal-order", String(Math.min(siblings.indexOf(element), 5)));
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://pripple.in/#organization",
              name: "Pripple",
              url: "https://pripple.in/",
              logo: "https://pripple.in/logo.png",
              description: "Pripple is a collaborative creative studio creating websites, UI/UX experiences, brand identities, graphic design and AI-powered creative content for businesses worldwide.",
            },
            {
              "@type": "WebSite",
              "@id": "https://pripple.in/#website",
              url: "https://pripple.in/",
              name: "Pripple",
              description: "Creative studio for websites, branding and digital experiences.",
              publisher: { "@id": "https://pripple.in/#organization" },
              inLanguage: "en-IN",
            },
            {
              "@type": "WebPage",
              "@id": "https://pripple.in/#webpage",
              url: "https://pripple.in/",
              name: "Pripple — Creative Studio for Websites, Branding & Digital Experiences",
              description: "Pripple is a collaborative creative studio creating websites, UI/UX experiences, brand identities, graphic design and AI-powered creative content for businesses worldwide.",
              isPartOf: { "@id": "https://pripple.in/#website" },
              about: { "@id": "https://pripple.in/#organization" },
              inLanguage: "en-IN",
            },
          ],
        })}
      </script>
      <main id="top" className="overflow-hidden bg-background text-foreground">
      <header className="site-header intro-header">
        <div className="page-shell grid grid-cols-[minmax(0,1fr)_auto] items-center py-5 lg:grid-cols-[1fr_auto_1fr]">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {[["WHO","who"],["WHAT","what"],["HOW","how"],["WORK","work"],["IMPACT","impact"]].map(([label,id]) => <a key={id} href={`#${id}`} className="nav-link">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden justify-self-end text-xs font-semibold uppercase tracking-widest lg:inline-flex">Start a project <ArrowRight className="ml-2 h-4 w-4" /></a>
          <button type="button" className="icon-button lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="mobile-menu lg:hidden" aria-label="Mobile navigation">{[["Who","who"],["What","what"],["How","how"],["Work","work"],["Impact","impact"],["Start a project","contact"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowRight className="h-4 w-4" /></a>)}</nav>}
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="page-shell relative z-10 pt-24 text-center sm:pt-28">
          <p className="hand-note intro-item intro-note mb-4">one little idea, going further</p>
          <h1 id="hero-title" className="intro-item intro-title mx-auto max-w-5xl font-display text-6xl leading-[0.9] sm:text-8xl lg:text-[8.5rem]">We make ideas <em className="text-primary">ripple.</em></h1>
          <p className="intro-item intro-copy mx-auto mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Pripple is a creative collective bringing design, technology, content and ideas together to help businesses create things people notice.</p>
          <div className="intro-item intro-actions mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="pripple-button primary">Start a project <ArrowRight className="h-4 w-4" /></a>
            <a href="#who" className="pripple-button secondary">Explore Pripple <ArrowDown className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="hero-art-wrap intro-art">
          <span className="cloud cloud-one" /><span className="cloud cloud-two" /><span className="flying-bird">⌁</span>
          <img src={studioImage} alt="An illustrated creative studio where a small collective sketches, designs and builds together" width={1792} height={896} className="hero-art" fetchPriority="high" />
        </div>
      </section>

      <section id="who" className="section-paper scroll-mt-20">
        <div className="page-shell section-pad">
          <SectionLabel number="01" label="Who" />
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div><h2 className="section-title">Not an agency.<br />Not just freelancers.<br /><em>A collective.</em></h2><p className="section-copy mt-7">Pripple brings together independent creative people with different skills and perspectives. Instead of building a fixed team for every project, we bring the right people together around the problem that needs solving.</p><ScribbleArrow className="mt-8 h-12 w-28 rotate-6 text-primary" /></div>
            <figure className="taped-image"><img src={collectiveImage} alt="Five creative specialists collaborating around one shared table" width={1536} height={896} loading="lazy" /><figcaption className="hand-note">made with a little chaos</figcaption></figure>
          </div>
        </div>
      </section>

      <section id="what" className="section-wash scroll-mt-20">
        <div className="page-shell section-pad"><SectionLabel number="02" label="What" /><h2 className="section-title max-w-3xl">So, what do we <em>actually</em> do?</h2><div className="service-grid">{services.map((service, index) => <article key={service.name} className={`service-paper paper-${index + 1}`}><span className="service-number">0{index + 1}</span><DoodleIcon type={service.icon} /><h3>{service.name}</h3><p>{service.copy}</p><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></div>
      </section>

      <section className="section-paper problem-section">
        <div className="page-shell section-pad"><SectionLabel number="03" label="The problem" /><div className="grid gap-12 lg:grid-cols-2 lg:items-center"><div><h2 className="section-title">You have an idea.<br /><em>Now what?</em></h2><div className="section-copy mt-7 space-y-3"><p>Sometimes you need a brand but don't need a branding agency.</p><p>A website but don't need a huge development team.</p><p>Content but don't want five different people managing it.</p></div><p className="mt-8 font-display text-3xl text-primary">That's where Pripple comes in.</p></div><ChaosSketch /></div></div>
      </section>

      <section id="how" className="process-section scroll-mt-20">
        <div className="page-shell section-pad"><SectionLabel number="04" label="How" /><h2 className="section-title max-w-3xl">From a little idea<br />to a <em>bigger ripple.</em></h2><div className="process-line">{process.map(([name, lead, copy], index) => <article className="process-step" key={name}><span>0{index + 1}</span><StepSketch step={index + 1} /><h3>{name}</h3><strong>{lead}</strong><p>{copy}</p></article>)}</div></div>
      </section>

      <section className="section-paper">
        <div className="page-shell section-pad"><SectionLabel number="05" label="Why Pripple" /><h2 className="section-title">Different minds.<br /><em>One direction.</em></h2><div className="principles-grid">{principles.map(([name, copy], index) => <article key={name}><PrincipleSketch index={index} /><span>0{index + 1}</span><h3>{name}</h3><p>{copy}</p></article>)}</div></div>
      </section>

      <section id="work" className="work-section scroll-mt-20">
        <div className="page-shell section-pad"><SectionLabel number="06" label="Work" /><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><h2 className="section-title">Things we've <em>made.</em></h2><p className="hand-note max-w-xs">Selected work concepts — real project stories can be pinned here next.</p></div><div className="work-grid">{projects.map((project,index) => <article key={project.title} className={`work-poster ${project.className}`}><span className="pin"/><div className="work-rings"/><small>Selected / 0{index + 1}</small><h3>{project.title}</h3><p>{project.kind}</p><ArrowRight className="h-5 w-5" /></article>)}</div><a href="#contact" className="text-link">View all work <ArrowRight className="h-4 w-4" /></a></div>
      </section>

      <section className="collective-section">
        <div className="page-shell section-pad"><div className="collective-spread"><div className="collective-copy"><SectionLabel number="07" label="The collective" /><div><h2>A team that changes<br /><em>with the project.</em></h2><p>Different projects need different people. Pripple brings together the right creative minds depending on what needs to be made.</p></div><p className="hand-note">one project, the right mix →</p></div><CollectiveGallery /></div></div>
      </section>

      <section id="impact" className="impact-section scroll-mt-20">
        <div className="page-shell section-pad"><SectionLabel number="08" label="The ripple" /><div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div><h2 className="section-title text-impact-foreground">What we create<br />can create <em>something else.</em></h2><p className="mt-7 max-w-xl text-lg leading-8 text-impact-muted">We believe creative work can create value beyond the project itself. Pripple's long-term purpose is to direct a portion of the value generated through our work toward supporting orphanages and creating positive impact.</p></div><ImpactRipple /></div></div>
      </section>

      <section className="section-paper">
        <div className="page-shell section-pad"><SectionLabel number="09" label="Questions" /><div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr]"><h2 className="section-title">Before we<br /><em>get started…</em></h2><div className="faq-list">{faqs.map(([question,answer],index) => <details key={question}><summary><span>0{index + 1}</span>{question}<span className="plus">+</span></summary><p>{answer}</p></details>)}</div></div></div>
      </section>

      <section id="contact" className="contact-section scroll-mt-20">
        <img src={sunsetImage} alt="An illustrated Pripple studio glowing warmly at sunset" width={1536} height={896} loading="lazy" />
        <div className="contact-overlay"><p className="hand-note">have something in mind?</p><h2>Got an idea?<br /><em>Let's make it ripple.</em></h2><p>Tell us what you're building, what you're trying to solve, or even just what you've been thinking about.</p><a href="mailto:pripplestudio@gmail.com" className="pripple-button primary">Start a project <ArrowRight className="h-4 w-4" /></a></div>
      </section>

      <footer className="footer"><div className="page-shell py-12"><div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]"><div><Logo /><p className="mt-4 max-w-xs text-sm text-muted-foreground">Creative collective<br />Design · Digital · Content · Ideas</p></div><nav aria-label="Footer navigation" className="footer-links">{[["Who","who"],["What","what"],["How","how"],["Work","work"],["Impact","impact"],["Contact","contact"]].map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="footer-links"><a href="mailto:pripplestudio@gmail.com">Email Pripple</a></div></div><div className="mt-12 border-t border-border pt-5 text-xs text-muted-foreground"><span>© 2026 Pripple</span></div></div></footer>
      </main>
    </>
  );
}

function SectionLabel({ number, label }: { number: string; label: string }) { return <div className="section-label"><span>{number}</span><span>—</span><span>{label}</span></div>; }

function ChaosSketch() { return <figure className="chaos-sketch"><img src={problemImage} alt="A person surrounded by floating creative work — a logo sheet, a laptop with a website, a camera, a phone, notes and deadlines — with ripples organising the mess" width={1408} height={1024} loading="lazy" /><div className="organising-ripple"><i/><i/><i/></div><figcaption className="hand-note chaos-caption">one clear way through →</figcaption></figure>; }

function CollectiveGallery() {
  return <div className="collective-gallery">
    <figure className="collective-feature"><img src={collectiveImage} alt="Creative specialists collaborating around a shared studio table" width={1536} height={896} loading="lazy" /><figcaption><span>People, picked for the problem</span><strong>One shared table</strong></figcaption></figure>
    <article className="collective-discipline"><span>01</span><DoodleIcon type="design" /><div><small>Brand · Design</small><strong>Shape the idea</strong></div></article>
    <article className="collective-discipline collective-discipline-digital"><span>02</span><DoodleIcon type="digital" /><div><small>Digital · Web</small><strong>Make it work</strong></div></article>
    <a href="#contact" className="collective-project"><span>Built around</span><strong>Your project</strong><ArrowRight /></a>
  </div>;
}

function ImpactRipple() { return <div className="impact-ripple" aria-label="One idea expanding into a community ripple"><div className="ripple-circles"><i/><i/><i/><i/><span>One idea</span></div><div className="impact-path"><span>One project</span><ArrowRight/><span>One client</span><ArrowRight/><strong>One ripple</strong></div><div className="community">{[1,2,3,4,5,6,7].map(n => <i key={n}/>)}</div></div>; }
