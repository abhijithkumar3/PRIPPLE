import { CSSProperties, FormEvent, Fragment, useEffect, useRef, useState } from "react";

const A = "/assets";

const projects: Array<{
  image: string;
  hoverImage: string;
  category: string;
  year: string;
  title: string;
  wide?: boolean;
  href?: string;
}> = [
    { image: "client-abhijith.png", hoverImage: "client-abhijith.png", category: "UI/UX & Portfolio", year: "2026", title: "Abhijithkumar N — UI/UX Designer", wide: true, href: "https://abhijithkumar3.vercel.app/" },
    { image: "client-bloomtoy.png", hoverImage: "client-bloomtoy.png", category: "Interactive Web", year: "2026", title: "Bloom Toy — Generative Botanical Toy", href: "https://bloomtoy.vercel.app/" },
    { image: "2e6eb.png", hoverImage: "fa869.png", category: "Content & Visuals", year: "2025", title: "Solstice Roasters" },
    { image: "dd560.png", hoverImage: "30132.png", category: "Web & Development", year: "2026", title: "Materia Atelier — Digital Flagship", wide: true },
  ];

const services = [
  ["Affiliate Marketing", "Partner Networks, Commission Funnels, Attribution", "31400.png"],
  ["Creative Design", "Brand Identity, Campaign Direction, UI/UX Systems", "9cb83.png"],
  ["Online Visibility", "Digital Presence, Brand Authority, Multi-Channel Reach", "7c0a4.png"],
  ["SEO Optimization", "Technical Audits, Keyword Strategy, Organic Ranking", "ff81f.png"],
  ["Web Development", "Custom Websites, Responsive Front-End, Speed", "dd560.png"],
  ["Social Media Handling", "Content Calendars, Community Growth, Engagement", "2e6eb.png"],
  ["Video Editing", "Reels & Shorts, Color Grading, Motion Graphics", "fa869.png"],
  ["Ads Management", "Meta & Google Ads, ROAS Scaling, Conversion Tracking", "30132.png"],
];

const journeyStepPathD =
  "M 0,140 L 185,140 C 218,140 226,215 258,215 L 420,215 C 452,215 460,290 492,290 L 655,290 C 687,290 695,365 726,365 L 890,365 C 922,365 930,440 960,440 L 1200,440";

type JourneyStepKind = "discover" | "think" | "create" | "refine" | "deliver";

const process: Array<{
  n: string;
  title: string;
  copy: string;
  kind: JourneyStepKind;
  xPct: number;
  yPx: number;
  threshold: number;
}> = [
    { n: "01", title: "Discover", copy: "We start by understanding your business, your audience, your challenges and what you want to achieve.", kind: "discover", xPct: 2.0, yPx: 140, threshold: 0.06 },
    { n: "02", title: "Think", copy: "We explore possibilities, exchange perspectives and develop a direction that gives your idea purpose.", kind: "think", xPct: 21.5, yPx: 215, threshold: 0.25 },
    { n: "03", title: "Create", copy: "The right creative minds come together to shape, design and develop the solution.", kind: "create", xPct: 41.0, yPx: 290, threshold: 0.45 },
    { n: "04", title: "Refine", copy: "We test, review and improve the work, making sure every detail has a reason to be there.", kind: "refine", xPct: 60.5, yPx: 365, threshold: 0.65 },
    { n: "05", title: "Deliver", copy: "We bring everything together into a finished experience, ready to make its mark.", kind: "deliver", xPct: 80.0, yPx: 440, threshold: 0.84 },
  ];

function StepMotionGraphic({ kind }: { kind: JourneyStepKind }) {
  return (
    <svg className={`step-motion kind-${kind}`} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      {kind === "discover" && (
        <g>
          <circle className="sm-pulse" cx="22" cy="22" r="16" stroke="#690108" strokeWidth="1.5" strokeOpacity="0.35" />
          <circle cx="22" cy="22" r="10" stroke="#013e37" strokeWidth="1.8" />
          <g className="sm-spin">
            <polygon points="22,13 25,22 22,20 19,22" fill="#690108" />
            <polygon points="22,31 25,22 22,24 19,22" fill="#013e37" />
          </g>
        </g>
      )}
      {kind === "think" && (
        <g>
          <g className="sm-rays">
            <path d="M22 4 V8 M8 10 L11 13 M36 10 L33 13 M5 21 H9 M35 21 H39" stroke="#690108" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <path d="M16 25 C14 22 14 16 17 13 C20 10 24 10 27 13 C30 16 30 22 28 25 C27 26.5 26 28 26 30 H18 C18 28 17 26.5 16 25 Z" fill="#ffefb3" stroke="#013e37" strokeWidth="1.8" />
          <path d="M19 34 H25 M20 37 H24" stroke="#013e37" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {kind === "create" && (
        <g>
          <path className="sm-draw" d="M6 34 Q14 28 20 33 T36 31" stroke="#690108" strokeWidth="1.8" strokeLinecap="round" />
          <g className="sm-nib">
            <path d="M24 26 L35 10 L39 13 L28 29 Z" fill="#013e37" />
            <path d="M21 31 L24 26 L28 29 Z" fill="#690108" />
          </g>
        </g>
      )}
      {kind === "refine" && (
        <g>
          <circle className="sm-spin" cx="22" cy="22" r="14" stroke="#013e37" strokeWidth="1.6" strokeDasharray="5 5" />
          <path className="sm-star" d="M22 11 L24.5 19.5 L33 22 L24.5 24.5 L22 33 L19.5 24.5 L11 22 L19.5 19.5 Z" fill="#690108" />
          <circle cx="34" cy="11" r="2" fill="#013e37" />
        </g>
      )}
      {kind === "deliver" && (
        <g>
          <g className="sm-launch">
            <path d="M10 34 L32 12" stroke="#013e37" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M21 12 H32 V23" stroke="#690108" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path className="sm-trail" d="M6 26 L12 20 M18 38 L24 32" stroke="#690108" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65" />
        </g>
      )}
    </svg>
  );
}

function JourneyCatIcon({ kind }: { kind: JourneyStepKind }) {
  return (
    <svg className={`journey-cat-svg kind-${kind}`} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {/* Ears */}
      <path d="M18 28 L23 12 L33 24 Z" fill="#efb389" stroke="#013e37" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M47 24 L57 12 L62 28 Z" fill="#efb389" stroke="#013e37" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Boxy cat head */}
      <rect x="14" y="22" width="52" height="44" rx="13" fill="#efb389" stroke="#013e37" strokeWidth="2.4" />
      {/* Dark face screen */}
      <rect x="21" y="30" width="38" height="28" rx="7" fill="#0d1412" />

      {kind === "discover" && (
        <g>
          <g className="jcat-scan">
            <circle cx="33" cy="43" r="3.4" fill="#92f0b4" />
            <circle cx="47" cy="43" r="3.4" fill="#92f0b4" />
          </g>
          <path d="M36 51 Q40 53 44 51" stroke="#92f0b4" strokeWidth="2" strokeLinecap="round" />
          <g className="jcat-prop">
            <circle cx="62" cy="54" r="7.5" fill="#ffefb3" stroke="#013e37" strokeWidth="2.2" />
            <line x1="67" y1="59" x2="73" y2="66" stroke="#013e37" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      )}

      {kind === "think" && (
        <g>
          <path d="M30 43 Q34 39 38 43" stroke="#92f0b4" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="43" r="3.2" fill="#92f0b4" />
          <path d="M37 51 H43" stroke="#92f0b4" strokeWidth="2" strokeLinecap="round" />
          <g className="jcat-bulb">
            <circle cx="40" cy="11" r="6" fill="#ffefb3" stroke="#690108" strokeWidth="2" />
            <path d="M37 17 H43" stroke="#690108" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      )}

      {kind === "create" && (
        <g>
          <path d="M29 44 Q33 39 37 44" stroke="#92f0b4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M43 44 Q47 39 51 44" stroke="#92f0b4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36 50 Q40 55 44 50" stroke="#92f0b4" strokeWidth="2" strokeLinecap="round" />
          <g className="jcat-pencil">
            <path d="M58 24 L69 13 L73 17 L62 28 Z" fill="#ffefb3" stroke="#690108" strokeWidth="2" strokeLinejoin="round" />
            <path d="M56 30 L58 24 L62 28 Z" fill="#690108" />
          </g>
        </g>
      )}

      {kind === "refine" && (
        <g>
          <rect x="25" y="38" width="12" height="9" rx="3" stroke="#ffefb3" strokeWidth="1.8" />
          <rect x="43" y="38" width="12" height="9" rx="3" stroke="#ffefb3" strokeWidth="1.8" />
          <line x1="37" y1="42" x2="43" y2="42" stroke="#ffefb3" strokeWidth="1.8" />
          <circle cx="31" cy="42.5" r="2" fill="#92f0b4" />
          <circle cx="49" cy="42.5" r="2" fill="#92f0b4" />
          <path d="M37 51 Q40 53 43 51" stroke="#92f0b4" strokeWidth="2" strokeLinecap="round" />
          <path className="jcat-sparkle" d="M66 20 L68 25 L73 27 L68 29 L66 34 L64 29 L59 27 L64 25 Z" fill="#ffefb3" stroke="#690108" strokeWidth="1.4" />
        </g>
      )}

      {kind === "deliver" && (
        <g>
          <path d="M29 42 Q33 38 37 42" stroke="#92f0b4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M43 42 Q47 38 51 42" stroke="#92f0b4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M35 50 Q40 55 45 50" stroke="#92f0b4" strokeWidth="2.2" strokeLinecap="round" />
          <path className="jcat-heart" d="M61 19 C61 15 66 15 66 19 C66 15 71 15 71 19 C71 23 66 27 66 27 C66 27 61 23 61 19 Z" fill="#ff8fa3" stroke="#690108" strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}

const testimonials = [
  {
    headline: "Effortless from day one.",
    tag: "BRAND IDENTITY & WEB",
    quote: "Pripple assembled a brand strategist, motion designer, and developer in 48 hours. Because they worked in parallel with us directly, we went from rough positioning to a live launch in three weeks without a single agency bottleneck.",
    name: "Joao M.",
    role: "Startup Founder, Nook Studio",
    avatar: "0a2b5.png",
  },
  {
    headline: "Smooth, thoughtful craft.",
    tag: "PRODUCT DESIGN & MOTION",
    quote: "Instead of layers of account managers, we were collaborating side-by-side with the actual senior specialists shaping our product. Every interaction, micro-animation, and design decision felt deliberate and deeply considered.",
    name: "Bruno K.",
    role: "UX Lead, Meridian Labs",
    avatar: "f5638.png",
  },
  {
    headline: "Always the right fit.",
    tag: "CAMPAIGN & GROWTH",
    quote: "Our launch needed copywriting, editorial art direction, and performance landing pages all moving at once. Pripple curated the exact independent minds for the brief—zero bloat, just sharp creative momentum.",
    name: "Lais A.",
    role: "Head of Marketing, Solis",
    avatar: "a27f1.png",
  },
  {
    headline: "Intentional at every step.",
    tag: "DESIGN SYSTEM & LAUNCH",
    quote: "Pripple brought together design and engineering effortlessly. Every detail—from typography and visual rhythm to responsive performance—felt grounded, cohesive, and built to last well beyond launch day.",
    name: "Clara R.",
    role: "Brand Director, Atelier Nord",
    avatar: "0a2b5.png",
  },
  {
    headline: "Calm, sharp momentum.",
    tag: "FULL-STACK REBRAND",
    quote: "Working with a collective gave our rebrand real speed without sacrificing craft. Like a ripple across water, each specialist picked up their piece in sync and delivered a site we are genuinely proud to share.",
    name: "Mateo S.",
    role: "Product Lead, Kinetix",
    avatar: "f5638.png",
  },
];

const prippleCollectivePoints = [
  {
    n: "01",
    kicker: "THE PRIPPLE WAY",
    title: "Parallel execution",
    copy: "Like a ripple in water, work splits across specialists so every piece moves at once—zero corporate barriers from idea to launch.",
    image: "collective-01.jpg",
    bg: "#013e37",
    fg: "#ffefb3",
    accent: "#92f0b4",
  },
  {
    n: "02",
    kicker: "THE PRIPPLE WAY",
    title: "Direct specialist access",
    copy: "You collaborate side-by-side with the people doing the actual craft.",
    image: "collective-02.jpg",
    bg: "#690108",
    fg: "#ffefb3",
    accent: "#ffefb3",
  },
  {
    n: "03",
    kicker: "THE PRIPPLE WAY",
    title: "Flexible team mix",
    copy: "We assemble the exact independent specialists your vision demands.",
    image: "collective-03.jpg",
    bg: "#f7f5ef",
    fg: "#013e37",
    accent: "#690108",
  },
  {
    n: "04",
    kicker: "THE PRIPPLE WAY",
    title: "Senior-first craft",
    copy: "Independent minds chosen for deep expertise in branding, design, tech & growth.",
    image: "collective-04.jpg",
    bg: "#052e1c",
    fg: "#ffefb3",
    accent: "#92f0b4",
  },
];

type ManifestoSegment = {
  text: string;
  em?: boolean;
  brAfter?: "always" | "desktop";
};

const manifestoSegments: ManifestoSegment[] = [
  { text: "We aren’t an agency—we’re a" },
  { text: "collective of freelancers", em: true },
  {
    text: "who love building great things. Pripple was built on a simple idea: the best creative work happens when",
  },
  { text: "independent minds", em: true },
  {
    text: "come together without corporate barriers. We connect diverse talents, bold ideas, and deep expertise across branding, design, technology, and",
  },
  { text: "digital experiences.", em: true },
];

const marqueeItems = [
  "BRANDING",
  "DIGITAL EXPERIENCES",
  "CREATIVE COLLECTIVE",
  "INDEPENDENT MINDS",
  "STRATEGY & DESIGN",
  "WEB & MOTION",
];

const manifestoStickers = [
  { label: "Professional overthinkers", className: "sticker-1", threshold: 0.22 },
  { label: "Zero corporate layers", className: "sticker-2", threshold: 0.55 },
];

const brandingSticker = {
  label: "Craft-first collective",
  className: "sticker-3",
  threshold: 0.82,
};

const manifestoReel = [
  "9cb83.png",
  "fa869.png",
  "31400.png",
  "dd560.png",
  "7c0a4.png",
  "2e6eb.png",
  "ff81f.png",
  "30132.png",
];

const totalManifestoWords = manifestoSegments.reduce(
  (count, segment) => count + segment.text.split(" ").length,
  0,
);

const catEmotions = [
  "love",
  "happy",
  "excited",
  "curious",
  "cool",
  "wink",
  "sleepy",
  "surprised",
] as const;
type CatEmotion = (typeof catEmotions)[number];

const catWhispers = [
  "Ideas are everywhere.",
  "Ask me about Pripple!",
  "Need a creative collective?",
];

function getCatReply(rawInput: string): string {
  const q = rawInput.toLowerCase().trim();

  // Specific services
  if (/seo/.test(q)) {
    return "Yes! Under 02 // SERVICES, we offer SEO Optimization — technical audits, keyword strategy, and organic ranking.";
  }
  if (/affiliate/.test(q)) {
    return "Yes! We offer Affiliate Marketing — partner networks, commission funnels, and attribution.";
  }
  if (/web\s*dev|website|frontend/.test(q)) {
    return "Yes! We offer Web Development — custom websites, responsive front-end builds, and high-speed performance.";
  }
  if (/social\s*media/.test(q)) {
    return "Yes! We offer Social Media Handling — content calendars, community growth, and engagement.";
  }
  if (/video|reel|short|editing/.test(q)) {
    return "Yes! We offer Video Editing — reels & shorts, color grading, and motion graphics.";
  }
  if (/ads|paid\s*media|roas/.test(q)) {
    return "Yes! We offer Ads Management — Meta & Google Ads, ROAS scaling, and conversion tracking.";
  }
  if (/creative\s*design|brand\s*identity|ui\s*\/?\s*ux/.test(q)) {
    return "Yes! We offer Creative Design — brand identity, campaign direction, and UI/UX systems.";
  }
  if (/visibility/.test(q)) {
    return "Yes! We offer Online Visibility — digital presence, brand authority, and multi-channel reach.";
  }

  // General services
  if (/(service|offer|grow|help\s*with|what\s*do\s*you\s*do)/.test(q)) {
    return "We offer 8 services: Affiliate Marketing, Creative Design, Online Visibility, SEO Optimization, Web Development, Social Media Handling, Video Editing, and Ads Management.";
  }

  // Specific clients / projects
  if (/abhijith/.test(q)) {
    return "Abhijithkumar N — UI/UX Designer (2026) is our featured UI/UX & Portfolio project at abhijithkumar3.vercel.app.";
  }
  if (/bloom/.test(q)) {
    return "Bloom Toy — Generative Botanical Toy (2026) is an Interactive Web client project at bloomtoy.vercel.app.";
  }
  if (/solstice/.test(q)) {
    return "Solstice Roasters (2025) is one of our Content & Visuals projects under 01 // IDEAS IN ACTION.";
  }
  if (/materia/.test(q)) {
    return "Materia Atelier — Digital Flagship (2026) is one of our Web & Development projects under 01 // IDEAS IN ACTION.";
  }

  // General work / projects
  if (/(work|project|portfolio|client|case)/.test(q)) {
    return "Our featured projects under 01 // IDEAS IN ACTION are Abhijithkumar N (UI/UX & Portfolio), Bloom Toy (Interactive Web), Solstice Roasters (Content & Visuals), and Materia Atelier (Web & Development).";
  }

  // Specific contact fields
  if (/(email|mail|gmail)/.test(q)) {
    return "You can email us at pripplestudio@gmail.com (or submit your email in the footer).";
  }
  if (/(phone|number|call|mobile)/.test(q)) {
    return "You can call or reach us at +91 86674 22080.";
  }
  if (/(contact|reach|hire|join|start|price|quote)/.test(q)) {
    return "Reach us at pripplestudio@gmail.com or +91 86674 22080, or click 'Join with Us ↗' in section 06.";
  }

  // Process
  if (/(process|journey|step|how.*work|discover|think|create|refine|deliver)/.test(q)) {
    return "Our 5-step process (04 // PATHS WE FOLLOW) is: 01 Discover → 02 Think → 03 Create → 04 Refine → 05 Deliver.";
  }

  // Why a collective / Ripple concept
  if (/(why|collective|ripple|different|belief|believe|team)/.test(q)) {
    return "Pripple is a collective built around the Ripple Concept: Parallel execution, Direct specialist access, Flexible team mix, and Senior-first craft.";
  }

  // Testimonials
  if (/(testimonial|review|feedback|joao|bruno|lais|clara|mateo)/.test(q)) {
    return "Clients like Joao M. (Nook Studio), Bruno K. (Meridian Labs), Lais A. (Solis), Clara R. (Atelier Nord), and Mateo S. (Kinetix) praise our fast parallel execution and direct senior collaboration.";
  }

  // Simple real-world & conversational questions
  if (/(how\s+are\s+you|how\s+r\s+u|how'?s\s+it\s+going|what'?s\s+up|wassup|how\s+do\s+you\s+do)/.test(q)) {
    return "Purring along nicely, thanks for asking! How are you doing today?";
  }
  if (/(i'?m\s+(good|great|fine|doing\s+well|okay|ok)|all\s+good)/.test(q)) {
    return "Glad to hear that! Feel free to ask me anything.";
  }
  if (/(who\s+are\s+you|what\s+is\s+your\s+name|what'?s\s+your\s+name|are\s+you\s+a\s+(cat|bot|ai))/.test(q)) {
    return "I'm Pripple's studio companion cat — part curious feline, part creative guide!";
  }
  if (/good\s+morning/.test(q)) {
    return "Good morning! Hope your day is off to a bright start.";
  }
  if (/good\s+afternoon/.test(q)) {
    return "Good afternoon! How's your day going so far?";
  }
  if (/good\s+evening/.test(q)) {
    return "Good evening! Winding down or sparking a new idea?";
  }
  if (/good\s+night/.test(q)) {
    return "Good night! Rest well and dream up something great.";
  }
  if (/(thank\s*you|thanks|thx|ty)\b/.test(q)) {
    return "You're very welcome! Anytime.";
  }
  if (/(bye|goodbye|see\s+you|cya)/.test(q)) {
    return "See you soon! Come back anytime.";
  }
  if (/what\s+time\s+is\s+it|current\s+time/.test(q)) {
    return `It's ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} right now.`;
  }
  if (/what\s+(day|date)\s+is\s+(it|today)|today'?s\s+date/.test(q)) {
    return `Today is ${new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })}.`;
  }
  if (/\bjoke\b/.test(q)) {
    return "Why did the designer bring a ladder to the studio? Because the client wanted to take the brand to the next level!";
  }
  const mathMatch = q.match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/x])\s*(-?\d+(?:\.\d+)?)\??$/);
  if (mathMatch) {
    const a = Number(mathMatch[1]);
    const op = mathMatch[2];
    const b = Number(mathMatch[3]);
    const result =
      op === "+"
        ? a + b
        : op === "-"
          ? a - b
          : op === "*" || op === "x"
            ? a * b
            : b !== 0
              ? a / b
              : null;
    if (result !== null && Number.isFinite(result)) {
      return `That equals ${Number.isInteger(result) ? result : Number(result.toFixed(4))}.`;
    }
  }
  if (/^(hi|hello|hey|meow|yo|hola|greetings)\b/.test(q)) {
    return "Meow! What would you like to know about Pripple?";
  }
  if (/(what\s+can\s+you\s+do|help\s+me|\bhelp\b)/.test(q)) {
    return "You can ask me simple everyday questions or anything about Pripple's services, projects, process, or contact details.";
  }

  return "Hmm, I'm not sure about that one yet — try asking me a simple question or anything about Pripple!";
}

function RobotCat({ emotion }: { emotion: CatEmotion }) {
  return (
    <svg className="robot-cat-svg" viewBox="0 0 132 114" fill="none" aria-hidden="true">
      {/* Wagging tail */}
      <path
        className="cat-tail"
        d="M96 86 C112 86, 120 74, 118 64 C117 58, 110 58, 110 64"
        stroke="#013e37"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Ears */}
      <path d="M28 30 L36 10 Q40 4 45 10 L54 28 Z" fill="#013e37" stroke="#013e37" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M35 26 L39 14 L47 26 Z" fill="#ffefb3" fillOpacity="0.32" />
      <path d="M62 28 L71 10 Q75 4 79 10 L87 30 Z" fill="#013e37" stroke="#013e37" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M69 26 L75 14 L81 26 Z" fill="#ffefb3" fillOpacity="0.32" />
      {/* Top buttons */}
      <rect x="47" y="21" width="9" height="5" rx="2" fill="#013e37" />
      <rect x="59" y="21" width="9" height="5" rx="2" fill="#013e37" />
      {/* Rectangular cream body */}
      <rect x="14" y="25" width="84" height="80" rx="18" fill="#ffefb3" stroke="#013e37" strokeWidth="2.5" />
      <rect x="19" y="30" width="74" height="70" rx="14" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />
      {/* Side accent */}
      <path d="M98 54 C106 54, 108 72, 98 76 Z" fill="#013e37" />
      {/* Dark screen */}
      <rect x="28" y="40" width="56" height="50" rx="8" fill="#0d1412" />
      {/* Side sensor dots */}
      <circle cx="22.5" cy="65" r="2" fill="#013e37" />
      <circle cx="89.5" cy="65" r="2" fill="#013e37" />

      {/* Face emotions */}
      {emotion === "love" && (
        <g>
          <path d="M36 61 Q43 56 50 61" stroke="#92f0b4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M62 61 Q69 56 76 61" stroke="#92f0b4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M53 69 C57 68 58 72 54 73 C58 74 57 78 52 77" stroke="#92f0b4" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path className="cat-heart h1" d="M65 71 C65 68 69 68 69 71 C69 68 73 68 73 71 C73 74 69 77 69 77 C69 77 65 74 65 71 Z" fill="#ffefb3" />
          <path className="cat-heart h2" d="M75 66 C75 64 77.5 64 77.5 66 C77.5 64 80 64 80 66 C80 68 77.5 70 77.5 70 C77.5 70 75 68 75 66 Z" fill="#92f0b4" />
        </g>
      )}
      {emotion === "happy" && (
        <g>
          <path d="M36 62 Q43 54 50 62" stroke="#92f0b4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M62 62 Q69 54 76 62" stroke="#92f0b4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M49 71 Q53 76 56 71 Q59 76 63 71" stroke="#ffefb3" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      )}
      {emotion === "excited" && (
        <g>
          <path className="cat-spark" d="M43 53 L45 58.5 L50.5 60.5 L45 62.5 L43 68 L41 62.5 L35.5 60.5 L41 58.5 Z" fill="#ffefb3" />
          <path className="cat-spark" d="M69 53 L71 58.5 L76.5 60.5 L71 62.5 L69 68 L67 62.5 L61.5 60.5 L67 58.5 Z" fill="#ffefb3" />
          <path d="M47 71 Q56 81 65 71 Z" fill="#92f0b4" />
        </g>
      )}
      {emotion === "curious" && (
        <g>
          <circle cx="43" cy="60" r="4.5" fill="#92f0b4" />
          <circle cx="69" cy="60" r="4.5" fill="#92f0b4" />
          <circle cx="56" cy="73" r="3" stroke="#ffefb3" strokeWidth="2.2" fill="none" />
        </g>
      )}
      {emotion === "cool" && (
        <g>
          <rect x="33" y="54" width="19" height="11" rx="3" fill="#ffefb3" />
          <rect x="60" y="54" width="19" height="11" rx="3" fill="#ffefb3" />
          <line x1="52" y1="58" x2="60" y2="58" stroke="#ffefb3" strokeWidth="2.5" />
          <path d="M49 74 Q57 78 64 72" stroke="#92f0b4" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      )}
      {emotion === "wink" && (
        <g>
          <path d="M36 61 Q43 55 50 61" stroke="#92f0b4" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="69" cy="60" r="4.2" fill="#92f0b4" />
          <path d="M49 72 Q56 78 63 72" stroke="#ffefb3" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )}
      {emotion === "sleepy" && (
        <g>
          <line x1="36" y1="61" x2="50" y2="61" stroke="#92f0b4" strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="61" x2="76" y2="61" stroke="#92f0b4" strokeWidth="3" strokeLinecap="round" />
          <circle cx="56" cy="73" r="2.2" fill="#ffefb3" />
          <text className="cat-zzz" x="70" y="51" fill="#ffefb3" fontSize="9" fontWeight="700">z</text>
          <text className="cat-zzz z2" x="76" y="45" fill="#92f0b4" fontSize="7" fontWeight="700">z</text>
        </g>
      )}
      {emotion === "surprised" && (
        <g>
          <ellipse cx="43" cy="59" rx="4" ry="5.5" fill="#92f0b4" />
          <ellipse cx="69" cy="59" rx="4" ry="5.5" fill="#92f0b4" />
          <ellipse cx="56" cy="74" rx="4" ry="5" stroke="#ffefb3" strokeWidth="2.4" fill="none" />
        </g>
      )}
    </svg>
  );
}

function HeroHairScene({
  src,
  mouseRef,
}: {
  src: string;
  mouseRef: React.RefObject<{ x: number; y: number; active: boolean }>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform sampler2D u_tex;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_imgRes;
      uniform vec2 u_mouse;
      uniform float u_hover;
      varying vec2 v_uv;

      void main() {
        float canvasAspect = u_res.x / max(u_res.y, 1.0);
        float imgAspect = u_imgRes.x / max(u_imgRes.y, 1.0);
        vec2 uv = v_uv;
        if (canvasAspect > imgAspect) {
          float scale = imgAspect / canvasAspect;
          uv.y = (uv.y - 0.5) * scale + 0.5;
        } else {
          float scale = canvasAspect / imgAspect;
          uv.x = (uv.x - 0.5) * scale + 0.5;
        }

        vec2 mouseUv = u_mouse;
        if (canvasAspect > imgAspect) {
          float scale = imgAspect / canvasAspect;
          mouseUv.y = (mouseUv.y - 0.5) * scale + 0.5;
        } else {
          float scale = canvasAspect / imgAspect;
          mouseUv.x = (mouseUv.x - 0.5) * scale + 0.5;
        }

        // Hair band spans roughly y: 0.34..0.66 in flipped WebGL UV space
        float hairBandY = smoothstep(0.32, 0.42, uv.y) * (1.0 - smoothstep(0.58, 0.68, uv.y));
        float hairSpanX = smoothstep(0.03, 0.14, uv.x) * (1.0 - smoothstep(0.86, 0.97, uv.x));

        // Keep face (center below horizon) completely sharp and still
        float faceX = 1.0 - smoothstep(0.075, 0.14, abs(uv.x - 0.50));
        float faceY = 1.0 - smoothstep(0.42, 0.51, uv.y);
        float faceProtect = 1.0 - (faceX * faceY);

        // Outer flowing hair tips sway more than the central crown
        float tipWeight = mix(0.45, 1.0, smoothstep(0.06, 0.34, abs(uv.x - 0.50)));
        float mask = hairBandY * hairSpanX * faceProtect * tipWeight;

        // Gentle left-to-right breeze waves + fine strand lift
        float breeze = sin(uv.x * 13.0 - u_time * 1.45 + uv.y * 7.0);
        float flutter = sin(uv.x * 29.0 - u_time * 2.25 - uv.y * 12.0);
        float lift = cos(uv.x * 9.0 - u_time * 1.15);

        vec2 offset = vec2(
          (breeze * 0.0032 + flutter * 0.0012),
          (lift * 0.0042 + flutter * 0.0014)
        ) * mask;

        // Non-stop smooth lip expression cycle around mouth center (0.50, 0.29)
        vec2 mouthCenter = vec2(0.50, 0.29);
        vec2 mDelta = uv - mouthCenter;
        float lipMask = exp(-((mDelta.x * mDelta.x) / 0.0022 + (mDelta.y * mDelta.y) / 0.00095));

        float phase = mod(u_time * 0.42, 4.0);
        float wSmile = smoothstep(0.0, 0.6, phase) * (1.0 - smoothstep(1.0, 1.8, phase));
        float wPart  = smoothstep(1.0, 1.7, phase) * (1.0 - smoothstep(2.1, 2.8, phase));
        float wSmirk = smoothstep(2.0, 2.7, phase) * (1.0 - smoothstep(3.1, 3.8, phase));

        float corner = smoothstep(0.01, 0.042, abs(mDelta.x));
        float rightCorner = smoothstep(0.005, 0.042, mDelta.x);
        float upperHalf = sign(mDelta.y);

        vec2 lipOffset = vec2(
          -mDelta.x * 0.08 * wSmile,
          (-corner * 0.0075 * wSmile)
          + (-upperHalf * 0.0042 * (1.0 - corner) * wPart)
          + (-rightCorner * 0.0085 * wSmirk)
        ) * lipMask;

        // Spiral swirl distortion around cursor in sky/ocean outside the face & hair
        vec2 sDelta = uv - mouseUv;
        sDelta.x *= imgAspect;
        float sDist = length(sDelta);
        float outsideHead = faceProtect * (1.0 - hairBandY * hairSpanX * 0.85);
        float swirlFalloff = exp(-sDist * 13.0) * smoothstep(0.24, 0.0, sDist);
        float swirlAngle = swirlFalloff * (0.85 + 0.35 * sin(sDist * 26.0 - u_time * 3.6)) * u_hover * outsideHead;
        float cs = cos(swirlAngle);
        float sn = sin(swirlAngle);
        vec2 rotated = vec2(sDelta.x * cs - sDelta.y * sn, sDelta.x * sn + sDelta.y * cs);
        rotated.x /= imgAspect;
        vec2 swirlOffset = (mouseUv + rotated) - uv;

        gl_FragColor = texture2D(u_tex, clamp(uv + offset + lipOffset + swirlOffset, 0.002, 0.998));
      }
    `;

    const compile = (type: number, srcText: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, srcText);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uImgRes = gl.getUniformLocation(prog, "u_imgRes");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uHover = gl.getUniformLocation(prog, "u_hover");

    let imgW = 1440;
    let imgH = 873;
    let ready = false;
    let rafId = 0;
    let disposed = false;
    let hoverSmooth = 0;

    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1440;
      imgH = img.naturalHeight || 873;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      ready = true;
    };

    const start = performance.now();
    const render = (now: number) => {
      if (disposed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w;
        canvas.height = h;
      }
      const m = mouseRef.current;
      const targetHover = m?.active ? 1 : 0;
      hoverSmooth += (targetHover - hoverSmooth) * 0.1;

      if (ready && canvas.width > 0 && canvas.height > 0) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uImgRes, imgW, imgH);
        gl.uniform2f(uMouse, m?.x ?? 0.5, m?.y ?? 0.5);
        gl.uniform1f(uHover, hoverSmooth);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [src, mouseRef]);

  return (
    <>
      <img className="hero-art" src={src} alt="" />
      <canvas className="hero-art-canvas" ref={canvasRef} aria-hidden="true" />
    </>
  );
}

function BeliefWaterScene({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform sampler2D u_tex;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_imgRes;
      uniform vec2 u_mouse;
      uniform float u_hover;
      varying vec2 v_uv;

      void main() {
        // Object-fit cover UV mapping
        float canvasAspect = u_res.x / max(u_res.y, 1.0);
        float imgAspect = u_imgRes.x / max(u_imgRes.y, 1.0);
        vec2 uv = v_uv;
        if (canvasAspect > imgAspect) {
          float scale = imgAspect / canvasAspect;
          uv.y = (uv.y - 0.5) * scale + 0.5;
        } else {
          float scale = canvasAspect / imgAspect;
          uv.x = (uv.x - 0.5) * scale + 0.5;
        }

        // Cat sits at roughly (0.542, 0.515) in flipped WebGL UV space
        vec2 catCenter = vec2(0.542, 0.515);
        vec2 delta = uv - catCenter;
        delta.x *= imgAspect;
        float dist = length(delta);
        float angle = atan(delta.y, delta.x);

        // Keep the cat silhouette completely crisp and still; ramp ripples smoothly around it
        float mask = smoothstep(0.068, 0.145, dist) * (1.0 - smoothstep(0.62, 0.95, dist));

        // Slow-motion organic concentric water waves + subtle directional water shimmer
        float wave1 = sin(dist * 54.0 - u_time * 1.15 + sin(angle * 3.0 + u_time * 0.35) * 0.45);
        float wave2 = sin(dist * 34.0 - u_time * 0.78 - cos(angle * 2.0 - u_time * 0.25) * 0.35);
        float ambient = sin(uv.x * 18.0 + u_time * 0.42) * cos(uv.y * 16.0 - u_time * 0.36);

        float combined = wave1 * 0.55 + wave2 * 0.35 + ambient * 0.25;
        vec2 dir = dist > 0.0001 ? normalize(delta) : vec2(0.0);
        vec2 offset = dir * combined * 0.0038 * mask;

        vec4 color = texture2D(u_tex, clamp(uv + offset, 0.002, 0.998));

        // Subtle realistic light refraction on wave crests
        float crest = pow(max(0.0, wave1 * 0.6 + wave2 * 0.4), 3.0) * mask;
        color.rgb += vec3(0.065, 0.075, 0.07) * crest;

        gl_FragColor = color;
      }
    `;

    const compile = (type: number, srcText: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, srcText);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uImgRes = gl.getUniformLocation(prog, "u_imgRes");

    let imgW = 1280;
    let imgH = 720;
    let ready = false;
    let rafId = 0;
    let disposed = false;

    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1280;
      imgH = img.naturalHeight || 720;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      ready = true;
    };

    const start = performance.now();
    const render = (now: number) => {
      if (disposed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w;
        canvas.height = h;
      }
      if (ready && canvas.width > 0 && canvas.height > 0) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uImgRes, imgW, imgH);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [src]);

  return (
    <div className="belief-media">
      <img src={src} alt="" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="section-label">{children}</p>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const servicePreviewRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroMouseRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [sent, setSent] = useState(false);
  const [footerEmail, setFooterEmail] = useState("");
  const [emailSending, setEmailSending] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [catOpen, setCatOpen] = useState(false);
  const [catEmotionIndex, setCatEmotionIndex] = useState(0);
  const [catHovered, setCatHovered] = useState(false);
  const [catWhisperIndex, setCatWhisperIndex] = useState(0);
  const [hoveredEditorialCol, setHoveredEditorialCol] = useState<number | null>(null);
  const [wordmarkJumping, setWordmarkJumping] = useState(false);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const wordmarkCharRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const wordmarkInViewRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const wordmarkSpringRef = useRef({
    pos: Array(7).fill(0) as number[],
    vel: Array(7).fill(0) as number[],
    raf: 0,
  });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [exitingTestimonial, setExitingTestimonial] = useState<number | null>(null);
  const [tCursorVisible, setTCursorVisible] = useState(false);
  const tDeckRef = useRef<HTMLDivElement>(null);
  const tExitTimerRef = useRef<number | null>(null);

  function cycleTestimonial(nextIndex?: number) {
    const total = testimonials.length;
    const prev = activeTestimonial;
    const target = typeof nextIndex === "number" ? nextIndex : (prev + 1) % total;
    if (target === prev) return;
    setExitingTestimonial(prev);
    setActiveTestimonial(target);
    if (tExitTimerRef.current) window.clearTimeout(tExitTimerRef.current);
    tExitTimerRef.current = window.setTimeout(() => {
      setExitingTestimonial(null);
    }, 680);
  }
  const [chatInput, setChatInput] = useState("");
  const [catThinking, setCatThinking] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ from: "bot" | "user"; text: string }>>([
    { from: "bot", text: "Meow! I'm Pripple's studio companion. How can we help bring your ideas to life?" },
  ]);
  const catThinkTimerRef = useRef<number | null>(null);
  const catTypeTimerRef = useRef<number | null>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const [manifestoProgress, setManifestoProgress] = useState(0);
  const journeyRef = useRef<HTMLDivElement>(null);
  const journeyDrawRef = useRef<SVGPathElement>(null);
  const journeyTipRef = useRef<SVGCircleElement>(null);
  const journeyTargetRef = useRef(0);
  const journeyCurrentRef = useRef(0);
  const [journeyProgress, setJourneyProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const el = manifestoRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, rect.height - vh);
      const start = vh * 0.15;
      const totalTravel = maxScroll * 0.9 + start;
      const next = Math.min(1, Math.max(0, (start - rect.top) / totalTravel));
      setManifestoProgress(next);

      const hEl = heroRef.current;
      if (hEl) {
        const hRect = hEl.getBoundingClientRect();
        const hScroll = Math.min(1, Math.max(0, -hRect.top / Math.max(hRect.height * 0.8, 1)));
        hEl.style.setProperty("--hscroll", hScroll.toFixed(4));
      }

      const jEl = journeyRef.current;
      if (jEl) {
        const jRect = jEl.getBoundingClientRect();
        const maxScroll = Math.max(1, jRect.height - vh);
        const jStart = vh * 0.12;
        const jTravel = maxScroll * 0.9 + jStart;
        journeyTargetRef.current = Math.min(1, Math.max(0, (jStart - jRect.top) / jTravel));
      }

      const wEl = wordmarkRef.current;
      if (wEl) {
        const wRect = wEl.getBoundingClientRect();
        const inView = wRect.top < vh * 0.98 && wRect.bottom > 0;
        wordmarkInViewRef.current = inView;
        setWordmarkJumping(inView);

        const curScrollY = window.scrollY || document.documentElement.scrollTop || 0;
        const deltaY = Math.max(-42, Math.min(42, curScrollY - lastScrollYRef.current));
        lastScrollYRef.current = curScrollY;

        if (inView && Math.abs(deltaY) > 0.3 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const spring = wordmarkSpringRef.current;
          for (let i = 0; i < 7; i++) {
            const waveWeight = 1 - i * 0.08;
            spring.vel[i] += -deltaY * 0.65 * waveWeight;
          }
          if (!spring.raf) {
            const stepSpring = () => {
              const s = wordmarkSpringRef.current;
              let active = false;
              const stiffness = 0.16;
              const damping = 0.78;
              for (let i = 0; i < 7; i++) {
                const neighborPull =
                  i > 0 ? (s.pos[i - 1] - s.pos[i]) * 0.06 : 0;
                const force = -stiffness * s.pos[i] + neighborPull;
                s.vel[i] = (s.vel[i] + force) * damping;
                s.pos[i] += s.vel[i];

                const clampedY = Math.max(-44, Math.min(44, s.pos[i]));
                const stretch = Math.max(-0.26, Math.min(0.42, -clampedY * 0.011));
                const sy = 1 + stretch;
                const sx = 1 - stretch * 0.42;

                const span = wordmarkCharRefs.current[i];
                if (span) {
                  span.style.transform = `translate3d(0, ${clampedY.toFixed(2)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
                }
                if (Math.abs(s.pos[i]) > 0.08 || Math.abs(s.vel[i]) > 0.08) {
                  active = true;
                } else {
                  s.pos[i] = 0;
                  s.vel[i] = 0;
                  if (span) {
                    span.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
                  }
                }
              }
              if (active) {
                s.raf = window.requestAnimationFrame(stepSpring);
              } else {
                s.raf = 0;
              }
            };
            spring.raf = window.requestAnimationFrame(stepSpring);
          }
        }
      }
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const jPath = journeyDrawRef.current;
    const jTip = journeyTipRef.current;
    if (!jPath) return;

    const totalLen = jPath.getTotalLength();
    jPath.style.strokeDasharray = `${totalLen}`;
    jPath.style.strokeDashoffset = `${totalLen}`;

    let rafId = 0;
    const smoothTick = () => {
      const target = journeyTargetRef.current;
      const current = journeyCurrentRef.current;
      const next = current + (target - current) * 0.055;
      journeyCurrentRef.current = Math.abs(target - next) < 0.0005 ? target : next;

      jPath.style.strokeDashoffset = `${totalLen * (1 - journeyCurrentRef.current)}`;
      if (jTip) {
        const pt = jPath.getPointAtLength(totalLen * journeyCurrentRef.current);
        jTip.setAttribute("cx", `${pt.x}`);
        jTip.setAttribute("cy", `${pt.y}`);
      }
      setJourneyProgress((prev) =>
        Math.abs(prev - journeyCurrentRef.current) < 0.005 ? prev : journeyCurrentRef.current,
      );
      rafId = window.requestAnimationFrame(smoothTick);
    };

    rafId = window.requestAnimationFrame(smoothTick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const emotionTimer = window.setInterval(() => {
      setCatEmotionIndex((prev) => (prev + 1) % catEmotions.length);
    }, 3400);
    const whisperTimer = window.setInterval(() => {
      setCatWhisperIndex((prev) => (prev + 1) % catWhispers.length);
    }, 4800);
    return () => {
      window.clearInterval(emotionTimer);
      window.clearInterval(whisperTimer);
    };
  }, []);

  const catMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!catOpen || !catMessagesRef.current) return;
    catMessagesRef.current.scrollTop = catMessagesRef.current.scrollHeight;
  }, [chatMessages, catOpen]);

  useEffect(() => {
    return () => {
      if (catThinkTimerRef.current) window.clearTimeout(catThinkTimerRef.current);
      if (catTypeTimerRef.current) window.clearInterval(catTypeTimerRef.current);
    };
  }, []);

  function sendCatMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || catThinking) return;
    const fullReply = getCatReply(trimmed);

    if (catThinkTimerRef.current) window.clearTimeout(catThinkTimerRef.current);
    if (catTypeTimerRef.current) window.clearInterval(catTypeTimerRef.current);

    setChatMessages((prev) => [...prev, { from: "user", text: trimmed }]);
    setCatThinking(true);
    setCatEmotionIndex(2);

    catThinkTimerRef.current = window.setTimeout(() => {
      setCatThinking(false);
      setCatEmotionIndex(0);
      let cursor = 0;
      setChatMessages((prev) => [...prev, { from: "bot", text: "" }]);

      catTypeTimerRef.current = window.setInterval(() => {
        cursor = Math.min(fullReply.length, cursor + 3);
        const slice = fullReply.slice(0, cursor);
        setChatMessages((prev) => {
          const next = [...prev];
          const lastIdx = next.length - 1;
          if (lastIdx >= 0 && next[lastIdx].from === "bot") {
            next[lastIdx] = { from: "bot", text: slice };
          }
          return next;
        });
        if (cursor >= fullReply.length && catTypeTimerRef.current) {
          window.clearInterval(catTypeTimerRef.current);
          catTypeTimerRef.current = null;
        }
      }, 18);
    }, 550);
  }

  function submitChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chatInput.trim()) return;
    sendCatMessage(chatInput);
    setChatInput("");
  }

  {/* Editorial column hover-reveal */ }

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = footerEmail.trim();
    if (!email || emailSending) return;
    setEmailSending(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/add3bfc8eb3767df6ca0ff1a24f7e25a", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          _subject: `New Client: ${email}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
          source: "Pripple Website Footer",
          message: `New client email submitted via Pripple footer: ${email}`,
        }),
      });
      if (!response.ok) throw new Error("FormSubmit request failed");
      setSent(true);
      setFooterEmail("");
    } catch {
      window.location.href = `mailto:pripplestudio@gmail.com?subject=${encodeURIComponent(
        `New Client: ${email}`,
      )}&body=${encodeURIComponent(`New client inquiry from Pripple website.\n\nClient Email: ${email}`)}`;
      setSent(true);
    } finally {
      setEmailSending(false);
    }
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { name, phone, email, message } = contactForm;
    try {
      await fetch("https://formsubmit.co/ajax/add3bfc8eb3767df6ca0ff1a24f7e25a", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          _subject: `New Client Inquiry from ${name || email}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
          message,
        }),
      });
    } catch {
      // Allow confirmation state even if offline
    }
    setContactSent(true);
    setContactForm({ name: "", phone: "", email: "", message: "" });
  }

  function copyContactInfo(field: "email" | "phone", value: string) {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  }

  return (
    <main>
      <section
        className="hero"
        id="home"
        ref={heroRef}
        onMouseMove={(e) => {
          const el = heroRef.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          heroMouseRef.current.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
          heroMouseRef.current.y = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
          heroMouseRef.current.active = true;
        }}
        onMouseLeave={() => {
          heroMouseRef.current.active = false;
        }}
      >
        <HeroHairScene src={`${A}/b542e.png`} mouseRef={heroMouseRef} />
        <header className="nav">
          <a className="logo" href="#home">PRIPPLE.</a>
          <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span />
            <span />
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"} onClick={() => setMenuOpen(false)}>
            <a href="#about">ABOUT</a>
            <a href="#services">WHAT WE DO</a>
            <a href="#work">OUR WORK</a>
            <a href="#why-collective">WHY PRIPPLE</a>
          </nav>
          <a className="contact-pill" href="#contact">Contact Us</a>
        </header>
        <div className="hero-title">
          <p>Ideas are everywhere.</p>
          <h1>WE MAKE THEM BETTER</h1>
        </div>
        <div className="hero-actions">
          <a className="bubble bubble-light" href="#contact">Let&apos;s Collaborate</a>
          <a className="bubble bubble-dark" href="#work">Explore Our Work</a>
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {marqueeItems.map((item) => (
                <Fragment key={`${dup}-${item}`}>
                  <span className="marquee-word">{item}</span>
                  <span className="marquee-star">✦</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="manifesto-stage" id="about" ref={manifestoRef}>
        <div className="manifesto">
          <div className="manifesto-copy">
            {manifestoStickers.map((sticker) => (
              <span
                key={sticker.label}
                className={
                  manifestoProgress >= sticker.threshold
                    ? `manifesto-sticker ${sticker.className} revealed`
                    : `manifesto-sticker ${sticker.className}`
                }
                aria-hidden="true"
              >
                {sticker.label}
              </span>
            ))}
            <p>
              {(() => {
                let wordIndex = 0;
                return manifestoSegments.map((segment, segIdx) => {
                  const words = segment.text.split(" ");
                  const firstWordThreshold = (wordIndex + 0.5) / totalManifestoWords;
                  const emRevealed = manifestoProgress >= firstWordThreshold;
                  const renderedWords = words.map((word, wIdx) => {
                    const currentIdx = wordIndex++;
                    const threshold = (currentIdx + 0.5) / totalManifestoWords;
                    const isRevealed = manifestoProgress >= threshold;
                    const isBrandingWord = word.toLowerCase().startsWith("branding");
                    const wordSpan = (
                      <span className={isRevealed ? "manifesto-word revealed" : "manifesto-word"}>
                        {word}
                      </span>
                    );
                    return (
                      <Fragment key={`${segIdx}-${wIdx}`}>
                        {isBrandingWord ? (
                          <span className="manifesto-anchor">
                            {wordSpan}
                            <span
                              className={
                                manifestoProgress >= brandingSticker.threshold
                                  ? `manifesto-sticker ${brandingSticker.className} revealed`
                                  : `manifesto-sticker ${brandingSticker.className}`
                              }
                              aria-hidden="true"
                            >
                              {brandingSticker.label}
                            </span>
                          </span>
                        ) : (
                          wordSpan
                        )}
                        {wIdx < words.length - 1 ? " " : null}
                      </Fragment>
                    );
                  });

                  return (
                    <Fragment key={segIdx}>
                      {segment.em ? (
                        <em className={emRevealed ? "manifesto-em revealed" : "manifesto-em"}>
                          {renderedWords}
                        </em>
                      ) : (
                        renderedWords
                      )}
                      {segIdx < manifestoSegments.length - 1 ? " " : null}
                    </Fragment>
                  );
                });
              })()}
            </p>
          </div>
        </div>
      </section>

      <div className="image-marquee" aria-hidden="true">
        <div className="image-marquee-track">
          {[0, 1].map((dup) => (
            <div className="image-marquee-group" key={dup}>
              {manifestoReel.map((image, idx) => (
                <div className="image-marquee-card" key={`${dup}-${idx}`}>
                  <img src={`${A}/${image}`} alt="" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="work section-dark" id="work">
        <div className="section-heading" data-reveal>
          <div>
            <Label>01 // IDEAS IN ACTION</Label>
            <h2>Good ideas. Beautifully made.</h2>
            <p>Every project begins with a different challenge. Every outcome tells a different story. Explore work shaped by creativity, collaboration and the desire to make something meaningful.</p>
          </div>
          <a className="square-link" href="#projects">View All Projects <span>→</span></a>
        </div>
        <div className="projects" id="projects">
          {projects.map((project, idx) => (
            <a
              className={`project-card ${project.wide ? "wide" : ""}`}
              href={project.href ?? "#contact"}
              target={project.href ? "_blank" : undefined}
              rel={project.href ? "noreferrer" : undefined}
              key={project.title}
              data-reveal
              style={{ transitionDelay: `${(idx % 2) * 90}ms` }}
            >
              <div
                className="project-image"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                }}
              >
                <img className="project-img-default" src={`${A}/${project.image}`} alt={`${project.title} — ${project.category}`} />
                <img className="project-img-hover" src={`${A}/${project.hoverImage}`} alt="" />
                {project === projects[0] && <span className="feature-tag">FEATURED CASE</span>}
                <span className="project-hover-pill">View Case Study <span>↗</span></span>
              </div>
              <div className="project-copy">
                <div><span>{project.category}</span><span>{project.year}</span></div>
                <h3>{project.title}<span>↗</span></h3>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading ink" data-reveal>
          <div><Label>02 // SERVICES</Label><h2>How can we help you grow?</h2></div>
          <p>We design, build, and scale modern digital growth systems — from high-converting websites to targeted campaigns.</p>
        </div>
        <div
          className="service-list"
          onMouseMove={(e) => {
            if (!servicePreviewRef.current) return;
            servicePreviewRef.current.style.setProperty("--sx", `${e.clientX}px`);
            servicePreviewRef.current.style.setProperty("--sy", `${e.clientY}px`);
          }}
          onMouseLeave={() => setHoveredService(null)}
        >
          {services.map(([name, details], index) => (
            <button
              className={activeService === index ? "service-row active" : "service-row"}
              onClick={() => setActiveService(activeService === index ? null : index)}
              onMouseEnter={() => setHoveredService(index)}
              key={name}
              data-reveal
              style={{ transitionDelay: `${index * 45}ms` }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{name}</strong>
              <small>{details}</small>
              <b>↗</b>
            </button>
          ))}
        </div>
        <div
          ref={servicePreviewRef}
          className={hoveredService !== null ? "service-preview visible" : "service-preview"}
          aria-hidden="true"
        >
          {services.map(([name, , image], index) => (
            <img
              key={name}
              src={`${A}/${image}`}
              alt=""
              className={hoveredService === index ? "active" : ""}
            />
          ))}
        </div>
      </section>

      <section className="why-collective editorial-reveal-section" id="why-collective">
        <div className="editorial-reveal-layout" data-reveal>
          <aside className="editorial-reveal-sidebar">
            <div>
              <Label>03 // WHY A COLLECTIVE</Label>
              <h2>Built differently.</h2>
              <p>
                Pripple is built around speed, craft, and direct collaboration—assembling
                independent specialists who move in parallel from idea to launch.
              </p>
            </div>
            <div className="editorial-reveal-index">
              <span>
                {hoveredEditorialCol !== null
                  ? `${prippleCollectivePoints[hoveredEditorialCol].n} / 04`
                  : "01 — 04"}
              </span>
            </div>
          </aside>

          <div
            className="editorial-reveal-columns"
            onMouseLeave={() => setHoveredEditorialCol(null)}
          >
            {prippleCollectivePoints.map((card, index) => {
              const isHovered = hoveredEditorialCol === index;
              return (
                <article
                  key={card.n}
                  className={`editorial-reveal-col${isHovered ? " is-hovered" : ""}`}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredEditorialCol(index)}
                  onFocus={() => setHoveredEditorialCol(index)}
                  onBlur={() => setHoveredEditorialCol(null)}
                >
                  <div className="editorial-reveal-bg" aria-hidden="true">
                    <img src={`${A}/${card.image}`} alt="" loading="lazy" />
                    <div className="editorial-reveal-scrim" />
                  </div>

                  <div className="editorial-reveal-content">
                    <header className="editorial-reveal-top">
                      <span className="editorial-reveal-num">{card.n}</span>
                      <span className="editorial-reveal-kicker">{card.kicker}</span>
                    </header>

                    <div className="editorial-reveal-bottom">
                      <h3>{card.title}</h3>
                      <p>{card.copy}</p>
                      <span className="editorial-reveal-tag">PRIPPLE COLLECTIVE</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="journey-stage" ref={journeyRef}>
        <div className="journey">
          <div className="journey-inner">
            <div className="journey-header" data-reveal>
              <Label>04 // PATHS WE FOLLOW</Label>
              <h2>Every great idea<br />has a journey.</h2>
            </div>

            <div className="journey-chart-wrap">
              <span className="chart-y-label" aria-hidden="true">HOW WE TURN IDEAS INTO EXPERIENCES</span>
              <div className="journey-chart">
                <svg
                  className="journey-chart-svg"
                  viewBox="0 0 1200 500"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d={journeyStepPathD}
                    stroke="#690108"
                    strokeOpacity="0.16"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    ref={journeyDrawRef}
                    d={journeyStepPathD}
                    stroke="#690108"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle
                    ref={journeyTipRef}
                    r="5"
                    fill="#ffefb3"
                    stroke="#690108"
                    strokeWidth="2.5"
                  />
                </svg>

                {process.map((step) => {
                  const isRevealed = journeyProgress >= step.threshold;
                  return (
                    <article
                      className={`chart-step ${isRevealed ? "revealed" : ""}`}
                      key={step.n}
                      style={{ left: `${step.xPct}%`, top: `${(step.yPx / 500) * 100}%` }}
                    >
                      <span className="chart-drop-line" aria-hidden="true" />
                      <span className="chart-dot" aria-hidden="true" />
                      <div className="chart-step-content">
                        <StepMotionGraphic kind={step.kind} />
                        <span className="chart-num">{step.n}</span>
                        <h3>{step.title}</h3>
                        <p>{step.copy}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
              <span className="chart-x-label" aria-hidden="true">Our creative process</span>
            </div>

            <p className="journey-note">Good ideas deserve more than a <em>starting point.</em> We shape, build and refine them into <em>meaningful experiences.</em></p>
          </div>
        </div>
      </section>

      <section className="belief">
        <div className="belief-inner">
          <div className="belief-left" data-reveal>
            <Label>05 // WHAT WE BELIEVE</Label>
            <h2>Connected<br />to the <em>Ripple</em><br />Concept</h2>
          </div>
          <BeliefWaterScene src={`${A}/fa869.png`} />
          <div className="belief-right" data-reveal style={{ transitionDelay: "90ms" }}>
            <p>One motion in still water carries energy across the whole surface. At Pripple, we work the same way—dividing each project across independent specialists so every discipline moves in parallel, delivering sharper work with greater craft and speed.</p>
            <blockquote>One spark sets the whole collective in motion.</blockquote>
          </div>
        </div>
      </section>

      <section className="collective">
        <div className="collective-layout">
          <div
            ref={tDeckRef}
            className="t226-deck-bg"
            role="button"
            tabIndex={0}
            aria-label="Cycle client testimonials"
            onClick={() => cycleTestimonial()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown" || event.key === "ArrowRight") {
                event.preventDefault();
                cycleTestimonial();
              } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                event.preventDefault();
                cycleTestimonial((activeTestimonial - 1 + testimonials.length) % testimonials.length);
              }
            }}
            onMouseEnter={() => setTCursorVisible(true)}
            onMouseLeave={() => setTCursorVisible(false)}
            onMouseMove={(event) => {
              const el = tDeckRef.current;
              if (!el) return;
              const rect = el.getBoundingClientRect();
              el.style.setProperty("--tcx", `${event.clientX - rect.left}px`);
              el.style.setProperty("--tcy", `${event.clientY - rect.top}px`);
            }}
          >
            <div className={`t226-cursor${tCursorVisible ? " is-visible" : ""}`} aria-hidden="true">
              ↓
            </div>

            <div className="t226-deck-stage">
              {testimonials.map((item, index) => {
                const total = testimonials.length;
                const depth = (index - activeTestimonial + total) % total;
                const isExiting = exitingTestimonial === index;
                return (
                  <div
                    key={item.name}
                    className={`t226-item depth-${depth}${isExiting ? " is-exiting" : ""}`}
                    style={{ zIndex: isExiting ? undefined : total - depth }}
                    aria-hidden={depth !== 0}
                  >
                    <article className="t226-card">
                      <div className="t226-top">
                        <span className="t226-tag">{item.tag}</span>
                        <h3 className="t226-heading">{item.headline}</h3>
                      </div>
                      <div className="t226-bottom">
                        <div className="t226-author">
                          <img src={`${A}/${item.avatar}`} alt={item.name} />
                          <div>
                            <strong className="t226-name">{item.name}</strong>
                            <span className="t226-role">{item.role}</span>
                          </div>
                        </div>
                        <p className="t226-quote">“{item.quote}”</p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <div className="t226-dashes" aria-label="Testimonial progress">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Show testimonial from ${item.name}`}
                  className={`t226-dash${activeTestimonial === index ? " is-active" : ""}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    cycleTestimonial(index);
                  }}
                />
              ))}
            </div>
          </div>
          <div className="collective-head" data-reveal>
            <h2>Not more of the same. Something different.</h2>
          </div>
        </div>
      </section>

      <section className="cta" id="contact">
        <Label>06 // LET&apos;S MAKE SOMETHING</Label>
        <h2>Every big thing starts somewhere.</h2>
        <p>Maybe it&apos;s an idea you&apos;ve been thinking about. Maybe it&apos;s a brand ready for a new direction. Or maybe it&apos;s something that hasn&apos;t been imagined yet.</p>
        <div>
          <button
            type="button"
            className="cta-primary"
            onClick={() => {
              setCopiedField(null);
              setJoinOpen(true);
            }}
          >
            Join with Us ↗
          </button>
        </div>
      </section>

      {joinOpen && (
        <div
          className="contact-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setJoinOpen(false);
          }}
        >
          <div className="contact-modal join-modal">
            <header className="contact-modal-head">
              <div>
                <p className="contact-modal-label">06 // JOIN WITH US</p>
                <h3 id="join-modal-title">Connect directly with Pripple.</h3>
              </div>
              <button
                type="button"
                className="contact-modal-close"
                aria-label="Close Join with Us box"
                onClick={() => setJoinOpen(false)}
              >
                ×
              </button>
            </header>

            <div className="join-rows">
              <div className="join-row">
                <div>
                  <span>EMAIL</span>
                  <strong>pripplestudio@gmail.com</strong>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  aria-label="Copy email address"
                  onClick={() => copyContactInfo("email", "pripplestudio@gmail.com")}
                >
                  {copiedField === "email" ? (
                    <span className="copied-tag">Copied</span>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="join-row">
                <div>
                  <span>PHONE NUMBER</span>
                  <strong>+91 86674 22080</strong>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  aria-label="Copy phone number"
                  onClick={() => copyContactInfo("phone", "+91 86674 22080")}
                >
                  {copiedField === "phone" ? (
                    <span className="copied-tag">Copied</span>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {contactOpen && (
        <div
          className="contact-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setContactOpen(false);
          }}
        >
          <div className="contact-modal">
            <header className="contact-modal-head">
              <div>
                <p className="contact-modal-label">06 // GET IN TOUCH</p>
                <h3 id="contact-modal-title">Tell us about your idea.</h3>
              </div>
              <button
                type="button"
                className="contact-modal-close"
                aria-label="Close Get in Touch form"
                onClick={() => setContactOpen(false)}
              >
                ×
              </button>
            </header>

            {contactSent ? (
              <div className="contact-success" role="status">
                <p>Thank you — we&apos;ve received your note and will be in touch soon.</p>
                <button type="button" onClick={() => setContactOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submitContact}>
                <div className="contact-grid">
                  <label>
                    <span>NAME</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </label>
                  <label>
                    <span>PHONE NUMBER (OPTIONAL)</span>
                    <input
                      type="tel"
                      placeholder="+91 86674 22080"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </label>
                </div>
                <label>
                  <span>EMAIL</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </label>
                <label>
                  <span>SHORT MESSAGE</span>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us a little about your project or idea..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                  />
                </label>
                <button type="submit">SEND MESSAGE ↗</button>
              </form>
            )}
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-top">
          <div>
            <p className="footer-brand">PRIPPLE.</p>
            <form onSubmit={submitEmail}>
              <input
                type="email"
                name="email"
                aria-label="Email address"
                placeholder="pripplestudio@gmail.com"
                value={footerEmail}
                onChange={(e) => {
                  setFooterEmail(e.target.value);
                  if (sent) setSent(false);
                }}
                required
              />
              <button type="submit" disabled={emailSending}>
                {emailSending ? "SENDING..." : sent ? "SENT" : "SEND"}
              </button>
            </form>
            <div className="socials">
              <a href="#home" aria-label="Instagram"><img src={`${A}/eedee.svg`} alt="" /></a>
              <a href="#home" aria-label="LinkedIn"><img src={`${A}/1b057.svg`} alt="" /></a>
              <a href="mailto:pripplestudio@gmail.com" aria-label="Email"><img src={`${A}/62762.svg`} alt="" /></a>
            </div>
          </div>
          <nav>
            <div><h3>Services</h3><a href="#services">SEO Optimization</a><a href="#services">Web Development</a><a href="#services">Creative Design</a></div>
            <div><h3>Growth</h3><a href="#services">Ads Management</a><a href="#services">Affiliate Marketing</a><a href="#services">Social Media</a></div>
            <div><h3>Company</h3><a href="#about">About us</a><a href="#work">Case Studies</a><a href="#contact">Contact</a></div>
          </nav>
        </div>
        <div
          ref={wordmarkRef}
          className={`wordmark${wordmarkJumping ? " is-jumping" : ""}`}
          aria-label="PRIPPLE"
        >
          {"PRIPPLE".split("").map((char, index) => (
            <span
              key={`${char}-${index}`}
              ref={(el) => {
                wordmarkCharRefs.current[index] = el;
              }}
              className="wordmark-char"
              style={{ "--char-index": index } as CSSProperties}
              aria-hidden="true"
            >
              {char}
            </span>
          ))}
        </div>
        <p className="copyright">CRAFTED BY PRIPPLE.IN · COPYRIGHT © 2026. ALL RIGHTS RESERVED.</p>
      </footer>

      <div className="cat-companion">
        {catOpen && (
          <section className="cat-chat" aria-label="Pripple AI Companion">
            <header className="cat-chat-head">
              <div>
                <p className="cat-chat-label">PRIPPLE COMPANION</p>
                <h3>Hello, curious mind.</h3>
              </div>
              <button
                type="button"
                className="cat-chat-close"
                aria-label="Close chat"
                onClick={() => setCatOpen(false)}
              >
                ×
              </button>
            </header>
            <div className="cat-chat-messages" ref={catMessagesRef}>
              {chatMessages.map((msg, i) => (
                <div className={`cat-msg ${msg.from}`} key={i}>
                  <p style={{ whiteSpace: "pre-line" }}>{msg.text}</p>
                </div>
              ))}
              {catThinking && (
                <div className="cat-msg bot is-thinking" aria-label="Pripple companion is thinking">
                  <span className="cat-thinking-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              )}
            </div>
            <form className="cat-chat-form" onSubmit={submitChat}>
              <input
                type="text"
                placeholder="Write a message..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                aria-label="Message Pripple Companion"
              />
              <button type="submit">SEND</button>
            </form>
          </section>
        )}

        {!catOpen && (
          <div className="cat-whisper" role="status">
            {catWhispers[catWhisperIndex]}
          </div>
        )}

        <button
          type="button"
          className="cat-trigger"
          aria-label={catOpen ? "Close Pripple companion chat" : "Open Pripple companion chat"}
          aria-expanded={catOpen}
          onClick={() => setCatOpen((prev) => !prev)}
          onMouseEnter={() => setCatHovered(true)}
          onMouseLeave={() => setCatHovered(false)}
        >
          <RobotCat emotion={catHovered ? "love" : catEmotions[catEmotionIndex]} />
        </button>
      </div>
    </main>
  );
}
