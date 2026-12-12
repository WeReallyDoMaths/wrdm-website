"use client";

import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import { InlineMath } from "react-katex";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, YOUTUBE_CHANNEL_URL, courses, freeLevels } from "./data";

export function LessonTimes({ uae, uk }: { uae: string; uk: string }) {
  return <span className="wrdm-time-pair"><span className="wrdm-time-uae">{uae} UAE</span><span className="wrdm-time-uk">{uk} UK</span></span>;
}
const mathItems = [
  // IGCSE algebra, geometry, trigonometry and probability.
  "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
  "a^2+b^2=c^2",
  "y=mx+c",
  "(a+b)^2=a^2+2ab+b^2",
  "a^m a^n=a^{m+n}",
  "u_n=a+(n-1)d",
  "S_n=\\frac{n}{2}[2a+(n-1)d]",
  "\\frac{a}{\\sin A}=\\frac{b}{\\sin B}",
  "a^2=b^2+c^2-2bc\\cos A",
  "A=\\frac12 ab\\sin C",
  "C=2\\pi r",
  "A=\\pi r^2",
  "V=\\frac43\\pi r^3",
  "P(A')=1-P(A)",
  "f^{-1}(f(x))=x",
  // International A Level pure mathematics, statistics and mechanics.
  "\\sin^2\\theta+\\cos^2\\theta=1",
  "\\sin 2\\theta=2\\sin\\theta\\cos\\theta",
  "\\cos 2\\theta=1-2\\sin^2\\theta",
  "\\frac{d}{dx}(x^n)=nx^{n-1}",
  "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)",
  "\\frac{d}{dx}(e^x)=e^x",
  "\\frac{d}{dx}(\\ln x)=\\frac1x",
  "\\int\\cos x\\,dx=\\sin x+C",
  "\\log_a(xy)=\\log_a x+\\log_a y",
  "S_n=\\frac{a(1-r^n)}{1-r}\\quad(r\\ne1)",
  "\\mathbf r=\\mathbf a+t\\mathbf b",
  "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}",
  "X\\sim\\mathrm{B}(n,p)",
  "P(X=k)=\\binom nk p^k(1-p)^{n-k}",
  "X\\sim\\mathrm{N}(\\mu,\\sigma^2)",
  "Z=\\frac{X-\\mu}{\\sigma}",
  "v=u+at",
  "s=ut+\\frac12at^2",
  "v^2=u^2+2as",
  "F=ma",
  "E_k=\\frac12mv^2",
];
type MathParticle = {
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
  vx: number;
  vy: number;
};

function containMathParticle(p: MathParticle, width: number, height: number) {
  const maxX = Math.max(0, width - p.width);
  const maxY = Math.max(0, height - p.height);
  if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); }
  if (p.x > maxX) { p.x = maxX; p.vx = -Math.abs(p.vx); }
  if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); }
  if (p.y > maxY) { p.y = maxY; p.vy = -Math.abs(p.vy); }
}

function advanceMathParticles(particles: MathParticle[], width: number, height: number, dt: number) {
  for (const p of particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    containMathParticle(p, width, height);
  }
  // Resolve the padded rectangles, including tall fractions and wide formulae.
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = b.x + b.width / 2 - a.x - a.width / 2;
        const dy = b.y + b.height / 2 - a.y - a.height / 2;
        const overlapX = (a.width + b.width) / 2 - Math.abs(dx);
        const overlapY = (a.height + b.height) / 2 - Math.abs(dy);
        if (overlapX <= 0 || overlapY <= 0) continue;
        if (overlapX < overlapY) {
          const direction = dx >= 0 ? 1 : -1;
          a.x -= direction * (overlapX + 0.1) / 2;
          b.x += direction * (overlapX + 0.1) / 2;
          if ((a.vx - b.vx) * direction > 0) {
            [a.vx, b.vx] = [b.vx, a.vx];
          }
        } else {
          const direction = dy >= 0 ? 1 : -1;
          a.y -= direction * (overlapY + 0.1) / 2;
          b.y += direction * (overlapY + 0.1) / 2;
          if ((a.vy - b.vy) * direction > 0) {
            [a.vy, b.vy] = [b.vy, a.vy];
          }
        }
        containMathParticle(a, width, height);
        containMathParticle(b, width, height);
      }
    }
  }
}

function MathWatermark() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) return;
    const elements = Array.from(background.querySelectorAll<HTMLElement>(".wrdm-floating-symbol"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let particles: MathParticle[] = [];
    let frame = 0;
    let lastTime = 0;
    let disposed = false;
    let viewportWidth = 0;
    let viewportHeight = 0;

    function paint() {
      for (const p of particles) {
        elements[p.index].style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        elements[p.index].style.visibility = "visible";
      }
    }

    function tick(time: number) {
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.032) : 0;
      lastTime = time;
      advanceMathParticles(particles, viewportWidth, viewportHeight, dt);
      paint();
      frame = requestAnimationFrame(tick);
    }

    function initialise() {
      if (disposed || !background) return;
      cancelAnimationFrame(frame);
      lastTime = 0;
      viewportWidth = background.clientWidth;
      viewportHeight = background.clientHeight;
      particles = [];
      for (const element of elements) element.style.visibility = "hidden";
      // Use fewer formulae on smaller screens and never start them overlapping.
      const count = viewportWidth < 600 ? 6 : viewportWidth < 900 ? 10 : 18;
      let seed = 12345;
      function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      }
      for (let i = 0; i < count; i++) {
        const index = (i * 7) % elements.length;
        const box = elements[index].getBoundingClientRect();
        if (box.width >= viewportWidth || box.height >= viewportHeight) continue;
        for (let attempt = 0; attempt < 200; attempt++) {
          const x = random() * (viewportWidth - box.width);
          const y = random() * (viewportHeight - box.height);
          const intersects = particles.some(p =>
            x < p.x + p.width + 8 && x + box.width + 8 > p.x &&
            y < p.y + p.height + 8 && y + box.height + 8 > p.y
          );
          if (intersects) continue;
          const angle = random() * Math.PI * 2;
          const speed = 16 + random() * 14;
          particles.push({ index, x, y, width: box.width, height: box.height,
            vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed });
          break;
        }
      }
      paint();
      if (!motion.matches) frame = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(initialise);
    observer.observe(background);
    motion.addEventListener("change", initialise);
    initialise();
    // Measure again once the mathematical fonts have loaded.
    void document.fonts.ready.then(initialise);
    document.fonts.addEventListener("loadingdone", initialise);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", initialise);
      document.fonts.removeEventListener("loadingdone", initialise);
    };
  }, []);

  return (
    <div ref={backgroundRef} aria-hidden="true" className="wrdm-math-background">
      {mathItems.map((math, index) => (
        <div key={index} className="wrdm-floating-symbol">
          <InlineMath math={math} />
        </div>
      ))}
      <style jsx global>{`
        .wrdm-math-background {
          position: fixed;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          background: #fdfcf9;
        }
        .wrdm-floating-symbol {
          position: absolute;
          top: 0;
          left: 0;
          width: max-content;
          padding: 10px;
          color: #b5a47a;
          opacity: .24;
          visibility: hidden;
          white-space: nowrap;
          font-size: clamp(.65rem, 1vw, .95rem);
        }
      `}</style>
    </div>
  );
}

type NavLink = { label: string; href: string; note?: string };
type NavItem = { label: string; href: string; groups?: { heading?: string; links: NavLink[] }[] };

// The top menu. Items with groups open a dropdown (desktop) or a collapsible section (mobile).
const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Courses",
    href: "/courses",
    groups: [
      {
        heading: "Year 11 (IGCSE)",
        links: courses.filter((c) => c.level.startsWith("KS4")).map((c) => ({ label: c.title, href: `/courses/${c.slug}`})),
      },
      {
        heading: "International A Level",
        links: courses.filter((c) => c.level.startsWith("KS5")).map((c) => ({ label: c.title, href: `/courses/${c.slug}` })),
      },
      {
        links: [
          { label: "All courses and timetable", href: "/courses" },
          { label: "Prices", href: "/#prices" },
        ],
      },
    ],
  },
  {
    label: "Free for Students",
    href: "/free-resources",
    groups: [
      {
        heading: "Free videos and worksheets",
        links: freeLevels.map((l) => ({ label: l.name, href: `/free-resources/${l.slug}`, note: l.years })),
      },
      { links: [{ label: "All free resources", href: "/free-resources" }] },
    ],
  },
  {
    label: "For Teachers",
    href: "/free-resources/teachers",
    groups: [
      {
        heading: "Free for teachers",
        links: [
          { label: "PowerPoints", href: "/free-resources/teachers#powerpoints", note: "With planning notes" },
          { label: "Worksheets", href: "/free-resources/teachers#worksheets", note: "Ready to print" },
        ],
      },
      { links: [{ label: "How I plan, and feedback", href: "/free-resources/teachers" }] },
    ],
  },
  {
    label: "Support",
    href: "/support",
    groups: [
      {
        links: [
          { label: "Weekly drop-ins", href: "/support#drop-ins", note: "Live help with any question" },
          { label: "Assignment marking", href: "/support#marking", note: "Written feedback in 5 working days" },
          { label: "Small-group tuition", href: "/support#group-tuition", note: "Live lessons, up to 8 students" },
        ],
      },
    ],
  },
  { label: "Results", href: "/#results" },
  { label: "Contact", href: "/#contact" },
];

function Chevron() {
  return (
    <svg className="wrdm-nav-chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openMenu) return;
    function onPointer(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenMenu(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  return (
    <div className="wrdm-site">
      <MathWatermark />
      <style jsx global>{`
        .wrdm-site {
          --navy: #172338;
          --gold: #927020;
          --muted: #475569;
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          background: #fdfcf9;
          color: var(--navy);
          color-scheme: light;
          font-family: var(--font-geist-sans, "Segoe UI"), Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .wrdm-site *, .wrdm-site *::before, .wrdm-site *::after { box-sizing: border-box; }
        .wrdm-site h1, .wrdm-site h2, .wrdm-site h3, .wrdm-site p { margin: 0; }
        .wrdm-site a { color: inherit; text-decoration: none; }
        .wrdm-site a, .wrdm-site button {
          transition: color 180ms ease, background-color 180ms ease,
            border-color 180ms ease, box-shadow 180ms ease;
        }
        .wrdm-site a:focus-visible, .wrdm-site button:focus-visible,
        .wrdm-site summary:focus-visible {
          outline: 3px solid var(--gold);
          outline-offset: 5px;
        }
        .wrdm-site ::selection { background: #eee4cb; color: var(--navy); }
        .wrdm-site .wrdm-container { width: min(100% - 4rem, 1280px); margin-inline: auto; }
        .wrdm-site .wrdm-content, .wrdm-site .wrdm-footer { position: relative; z-index: 10; }
        .wrdm-site section[id], .wrdm-site h3[id] { scroll-margin-top: 7rem; }
        .wrdm-site .wrdm-header {
          position: fixed;
          inset: 0 0 auto;
          z-index: 50;
          background: rgba(255,255,255,.94);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(146,112,32,.16);
          box-shadow: 0 3px 24px rgba(23,35,56,.025);
        }
        .wrdm-site .wrdm-header-row {
          display: flex; align-items: center; justify-content: space-between;
          gap: 1.5rem; min-height: 74px;
        }
        .wrdm-site .wrdm-brand { color: var(--gold); font-weight: 700; letter-spacing: .03em; font-size: 1.15rem; }
        .wrdm-site .wrdm-desktop-nav { display: flex; align-items: center; gap: 1rem; }
        .wrdm-site .wrdm-desktop-nav a { font-size: .85rem; color: var(--muted); font-weight: 500; }
        .wrdm-site .wrdm-desktop-nav a:hover, .wrdm-site .wrdm-footer a:hover { color: var(--gold); }
        .wrdm-site .wrdm-button {
          display: inline-flex; align-items: center; justify-content: center;
          min-height: 48px; padding: .9rem 1.5rem;
          border: 1px solid transparent; border-radius: .8rem;
          font-size: .9rem; font-weight: 600; text-align: center; line-height: 1.5;
        }
        .wrdm-site .wrdm-primary {
          color: #fff; background: linear-gradient(135deg, #172338, #263a53);
          box-shadow: 0 6px 16px rgba(23,35,56,.1);
        }
        .wrdm-site .wrdm-primary:hover { background: #263c59; box-shadow: 0 8px 24px rgba(23,35,56,.17); }
        .wrdm-site .wrdm-secondary { background: rgba(255,255,255,.94); border-color: #d8dce2; color: var(--navy); }
        .wrdm-site .wrdm-secondary:hover { border-color: var(--gold); background: #fff; }
        .wrdm-site .wrdm-header-actions { display: flex; align-items: center; gap: .65rem; }
        .wrdm-site .wrdm-brand-with-logo { display: inline-flex; align-items: center; gap: .65rem; flex-shrink: 0; }
        .wrdm-site .wrdm-brand-with-logo img { display: block; width: 56px; height: auto; border-radius: 50%; }
        @media (max-width: 1279px) {
          .wrdm-site .wrdm-brand-with-logo img { width: 48px; }
        }
        .wrdm-site .wrdm-header-actions .wrdm-button { padding-inline: 1rem; font-size: .82rem; }
        .wrdm-site .wrdm-resources-menu { position: relative; }
        .wrdm-site .wrdm-resources-menu summary { cursor: pointer; list-style: none; gap: .6rem; }
        .wrdm-site .wrdm-resources-menu summary::-webkit-details-marker { display: none; }
        .wrdm-site .wrdm-resources-chevron { flex-shrink: 0; color: var(--gold); transition: transform 180ms ease; }
        .wrdm-site .wrdm-resources-menu[open] .wrdm-resources-chevron { transform: rotate(180deg); }
        .wrdm-site .wrdm-resources-links { position: absolute; right: 0; top: calc(100% + .6rem); width: 260px; padding: .4rem; background: #fff; border: 1px solid #ded5bf; border-radius: .8rem; box-shadow: 0 10px 30px rgba(23,35,56,.12); }
        .wrdm-site .wrdm-resources-links::before { content: ""; position: absolute; left: 0; right: 0; top: -.7rem; height: .7rem; }
        .wrdm-site .wrdm-resources-links a { display: block; padding: .8rem; border-radius: .5rem; }
        .wrdm-site .wrdm-resources-links a:hover { background: #f5f2e9; }
        .wrdm-site .wrdm-resources-links span { display: block; font-size: .9rem; font-weight: 600; }
        .wrdm-site .wrdm-resources-links small { display: block; margin-top: .2rem; color: var(--muted); font-size: .77rem; }
        .wrdm-site .wrdm-resources-mobile { margin: .5rem 0; }
        .wrdm-site .wrdm-resources-mobile summary { width: 100%; justify-content: space-between; }
        .wrdm-site .wrdm-resources-mobile .wrdm-resources-links { position: static; width: 100%; margin-top: .5rem; box-shadow: none; }
        .wrdm-site .wrdm-desktop-nav { gap: .35rem; }
        .wrdm-site .wrdm-nav-link, .wrdm-site .wrdm-nav-trigger { display: inline-flex; align-items: center; gap: .3rem; padding: .55rem .7rem; border: 0; border-radius: .6rem; background: none; font: inherit; font-size: .88rem; font-weight: 500; color: var(--muted); cursor: pointer; }
        .wrdm-site .wrdm-nav-link:hover, .wrdm-site .wrdm-nav-trigger:hover, .wrdm-site .wrdm-nav-item.is-open .wrdm-nav-trigger, .wrdm-site .wrdm-nav-item:hover .wrdm-nav-trigger { color: var(--navy); background: #f5f2e9; }
        .wrdm-site .wrdm-nav-chevron { color: var(--gold); transition: transform .18s ease; }
        .wrdm-site .wrdm-nav-item { position: relative; }
        .wrdm-site .wrdm-nav-item.is-open .wrdm-nav-chevron, .wrdm-site .wrdm-nav-item:hover .wrdm-nav-chevron { transform: rotate(180deg); }
        .wrdm-site .wrdm-nav-panel { display: none; position: absolute; left: 50%; top: calc(100% + .5rem); transform: translateX(-50%); min-width: 280px; padding: .5rem; background: #fff; border: 1px solid #ded5bf; border-radius: .9rem; box-shadow: 0 14px 36px rgba(23,35,56,.14); z-index: 60; }
        .wrdm-site .wrdm-nav-panel::before { content: ""; position: absolute; left: 0; right: 0; top: -.6rem; height: .6rem; }
        .wrdm-site .wrdm-nav-item:hover .wrdm-nav-panel, .wrdm-site .wrdm-nav-item.is-open .wrdm-nav-panel { display: block; }
        .wrdm-site .wrdm-nav-group + .wrdm-nav-group { margin-top: .35rem; padding-top: .35rem; border-top: 1px solid #efe9dc; }
        .wrdm-site .wrdm-nav-heading { padding: .55rem .75rem .25rem; font-size: .68rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--gold); }
        .wrdm-site .wrdm-nav-panel a { display: block; padding: .55rem .75rem; border-radius: .55rem; font-size: .9rem; color: var(--navy); }
        .wrdm-site .wrdm-nav-panel a:hover { background: #f5f2e9; color: var(--navy); }
        .wrdm-site .wrdm-nav-panel a span { display: block; font-weight: 600; }
        .wrdm-site .wrdm-nav-panel a small { display: block; margin-top: .1rem; font-size: .76rem; color: var(--muted); }
        .wrdm-site .wrdm-nav-group-plain a { font-size: .85rem; color: var(--muted); }
        .wrdm-site .wrdm-header-apply { padding-inline: 1.4rem !important; background: linear-gradient(135deg, #b4975b, #927020); box-shadow: 0 6px 16px rgba(146,112,32,.25); }
        .wrdm-site .wrdm-header-apply:hover { background: #927020; }
        .wrdm-site .wrdm-mobile-links > a.wrdm-mobile-link.wrdm-mobile-link, .wrdm-site .wrdm-mobile-trigger { display: flex; width: 100%; align-items: center; justify-content: space-between; padding: .8rem 0; border: 0; border-bottom: 1px solid #efe9dc; background: none; font: inherit; font-size: 1rem; font-weight: 600; color: var(--navy); text-align: left; cursor: pointer; }
        .wrdm-site .wrdm-mobile-trigger[aria-expanded="true"] .wrdm-nav-chevron { transform: rotate(180deg); }
        .wrdm-site .wrdm-mobile-panel { padding: .3rem 0 .7rem .9rem; border-bottom: 1px solid #efe9dc; }
        .wrdm-site .wrdm-mobile-panel a { display: block; padding: .5rem 0; color: var(--muted); font-size: .95rem; }
        .wrdm-site .wrdm-mobile-panel .wrdm-nav-heading { padding-left: 0; }
        .wrdm-site .wrdm-mobile-links .wrdm-button { margin-top: .5rem; }
        .wrdm-site .wrdm-level-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.25rem; }
        .wrdm-site .wrdm-level-card { display: block; padding: 1.6rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.19); border-top: 3px solid #b4975b; border-radius: 1rem; transition: box-shadow .2s ease, transform .2s ease; }
        .wrdm-site .wrdm-level-card:hover { box-shadow: 0 12px 28px rgba(23,35,61,.1); transform: translateY(-2px); }
        .wrdm-site .wrdm-level-badge { display: inline-block; padding: .25rem .6rem; border-radius: .4rem; background: var(--navy); color: #fff; font-size: .75rem; font-weight: 700; letter-spacing: .06em; }
        .wrdm-site .wrdm-level-card h2 { margin-top: .9rem; font-size: 1.35rem; font-weight: 650; }
        .wrdm-site .wrdm-level-card p { margin-top: .45rem; color: var(--muted); font-size: .9rem; line-height: 1.7; }
        .wrdm-site .wrdm-level-card .wrdm-level-years { margin-top: .2rem; color: var(--gold); font-weight: 600; font-size: .82rem; }
        .wrdm-site .wrdm-level-card .wrdm-level-count { margin-top: 1rem; color: var(--navy); font-weight: 600; font-size: .85rem; }
        .wrdm-site .wrdm-coming-soon { padding: 1.4rem 1.6rem; border: 1px dashed rgba(146,112,32,.35); border-radius: 1rem; background: rgba(255,255,255,.8); color: var(--muted); }
        .wrdm-site .wrdm-sheet-list { display: grid; gap: 1rem; }
        .wrdm-site .wrdm-sheet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; padding: 1.4rem 1.6rem; background: #fff; border: 1px solid #e5dfd2; border-radius: 1rem; }
        .wrdm-site .wrdm-sheet h3 { margin-top: .3rem; font-size: 1.15rem; font-weight: 650; }
        .wrdm-site .wrdm-sheet p:not(.wrdm-eyebrow) { margin-top: .3rem; color: var(--muted); font-size: .9rem; }
        .wrdm-site .wrdm-sheet-actions { display: flex; flex-wrap: wrap; gap: .6rem; }
        .wrdm-site .wrdm-support-card { padding: 2rem 2.2rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.19); border-left: 4px solid #b4975b; border-radius: 1rem; }
        .wrdm-site .wrdm-support-card h2 { margin-top: .4rem; font-size: clamp(1.5rem, 2.5vw, 2rem); }
        .wrdm-site .wrdm-support-card ul { margin-top: 1rem; padding-left: 1.2rem; list-style: disc; color: var(--muted); line-height: 1.85; }
        .wrdm-site .wrdm-support-card li + li { margin-top: .35rem; }
        .wrdm-site .wrdm-week-routine { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 1rem; counter-reset: wk; }
        .wrdm-site .wrdm-week-routine li { position: relative; padding: 1.4rem 1.4rem 1.5rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.19); border-top: 3px solid #b4975b; border-radius: 1rem; }
        .wrdm-site .wrdm-week-routine h3 { margin-top: .5rem; font-size: 1.08rem; font-weight: 650; }
        .wrdm-site .wrdm-week-routine li > p:last-child { margin-top: .5rem; color: var(--muted); font-size: .9rem; line-height: 1.75; }
        .wrdm-site .wrdm-get-most { margin-top: 1.5rem; padding: 1.6rem 1.9rem; background: #17233d; color: #fff; border-radius: 1rem; }
        .wrdm-site .wrdm-get-most h3 { font-size: 1.2rem; font-weight: 650; color: #f4e9ca; }
        .wrdm-site .wrdm-get-most ul { margin-top: 1rem; display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: .7rem 2rem; }
        .wrdm-site .wrdm-get-most li { position: relative; padding-left: 1.4rem; font-size: .92rem; line-height: 1.7; color: rgba(255,255,255,.82); }
        .wrdm-site .wrdm-get-most li::before { content: "✓"; position: absolute; left: 0; color: #e2c47c; font-weight: 700; }
        .wrdm-site .wrdm-get-most strong { color: #fff; }
        .wrdm-site .wrdm-nudge { margin-top: .9rem; padding: .8rem 1.1rem; border-radius: .7rem; background: #f4e9ca; color: var(--navy); font-size: .92rem; line-height: 1.7; }
        .wrdm-site .wrdm-parent-tips { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1rem; }
        @media (max-width: 1023px) { .wrdm-site .wrdm-parent-tips { grid-template-columns: repeat(2,minmax(0,1fr)); } }
        @media (max-width: 639px) { .wrdm-site .wrdm-parent-tips { grid-template-columns: 1fr; } }
        .wrdm-site .wrdm-parent-tips article { padding: 1.4rem 1.5rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.19); border-left: 4px solid #b4975b; border-radius: 1rem; }
        .wrdm-site .wrdm-parent-tips h3 { font-size: 1.05rem; font-weight: 650; }
        .wrdm-site .wrdm-parent-tips p { margin-top: .5rem; color: var(--muted); font-size: .92rem; line-height: 1.75; }
        @media (max-width: 1023px) { .wrdm-site .wrdm-week-routine { grid-template-columns: repeat(2,minmax(0,1fr)); } }
        @media (max-width: 639px) { .wrdm-site .wrdm-sheet-actions { width: 100%; } .wrdm-site .wrdm-sheet-actions .wrdm-button { flex: 1 1 0; white-space: nowrap; } }
        @media (max-width: 639px) { .wrdm-site .wrdm-week-routine, .wrdm-site .wrdm-get-most ul { grid-template-columns: 1fr; } .wrdm-site .wrdm-get-most { padding: 1.4rem; } }
        .wrdm-site .wrdm-prose { max-width: 760px; }
        .wrdm-site .wrdm-prose p { margin-top: 1rem; color: var(--muted); font-size: 1.02rem; line-height: 1.9; }
        .wrdm-site .wrdm-menu-toggle { display: none; cursor: pointer; }
        .wrdm-site .wrdm-mobile-nav {
          padding: 1.2rem 0 1.5rem; border-top: 1px solid #e8e3d8;
          max-height: calc(100dvh - 82px); overflow-y: auto;
        }
        .wrdm-site .wrdm-mobile-links { display: flex; flex-direction: column; gap: .5rem; }
        .wrdm-site .wrdm-mobile-links > a:not(.wrdm-button) { padding: .75rem 0; color: var(--muted); }
        .wrdm-site .wrdm-eyebrow { color: var(--gold); font-size: .7rem; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; }
        .wrdm-site .wrdm-hero {
          display: block; padding: 8rem 0 3rem;
        }
        .wrdm-site .wrdm-time-pair { display: inline-flex; flex-wrap: wrap; align-items: baseline; column-gap: .55rem; row-gap: .12rem; }
        .wrdm-site .wrdm-time-uae { color: var(--navy); font-weight: 600; white-space: nowrap; }
        .wrdm-site .wrdm-time-uk { color: var(--muted); font-size: .92em; white-space: nowrap; }
        .wrdm-site .wrdm-time-uk::before { content: '·'; margin-right: .55rem; }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-time-pair { display: inline-flex; flex-direction: column; }
          .wrdm-site .wrdm-time-uk::before { content: none; }
        }
        .wrdm-site .wrdm-hero-copy { min-width: 0; }
        .wrdm-site .wrdm-hero-intro { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: clamp(2rem, 4vw, 3.5rem); margin-top: 1.5rem; }
        .wrdm-site .wrdm-hero-intro .wrdm-hero-tagline { margin-top: 0; font-weight: 600; }
        .wrdm-site .wrdm-key-dates { padding: .1rem .3rem .5rem; min-width: 0; }
        .wrdm-site .wrdm-key-dates h2 { font-size: 1rem; font-weight: 600; }
        .wrdm-site .wrdm-dates-caption { margin-top: .2rem; font-size: .77rem; color: var(--muted); }
        .wrdm-site .wrdm-date-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: stretch; gap: .85rem; margin-top: 1rem; }
        .wrdm-site .wrdm-date-note { position: relative; min-width: 0; padding: .85rem 1rem; background: #f4e9ca; border: 1px solid rgba(146,112,32,.15); border-radius: .5rem; box-shadow: 2px 4px 10px rgba(23,35,56,.06); transform: rotate(-.7deg); }
        .wrdm-site .wrdm-date-note::before { content: ''; position: absolute; top: -.3rem; left: calc(50% - 1rem); width: 2rem; height: .6rem; background: rgba(222,214,194,.8); border-radius: .1rem; transform: rotate(4deg); }
        .wrdm-site .wrdm-date-note:nth-child(2) { background: #f7efd9; transform: rotate(.7deg); }
        .wrdm-site .wrdm-date-note:nth-child(3) { grid-column: 1 / -1; display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 1.1rem; align-items: center; background: #eee4cb; transform: rotate(-.25deg); padding-block: .7rem; }
        .wrdm-site .wrdm-note-date { display: block; font-size: 1.08rem; font-weight: 700; color: var(--gold); line-height: 1.35; }
        .wrdm-site .wrdm-note-label { margin-top: .4rem; font-size: .68rem; color: var(--muted); font-weight: 600; }
        .wrdm-site .wrdm-date-note h3 { margin-top: .2rem; font-size: .83rem; font-weight: 600; line-height: 1.4; }
        .wrdm-site .wrdm-note-time { margin-top: .4rem; font-size: .72rem; color: var(--muted); line-height: 1.5; }
        .wrdm-site .wrdm-date-note {
          transform-origin: 50% 0%;
          animation: wrdm-note-breeze 7.6s ease-in-out infinite;
          animation-delay: -2.1s;
          --note-tilt: -2deg;
        }
        .wrdm-site .wrdm-date-note:nth-child(2) {
          --note-tilt: 2deg;
          animation-duration: 8.9s;
          animation-delay: -5.4s;
        }
        .wrdm-site .wrdm-date-note:nth-child(3) {
          --note-tilt: -1deg;
          animation-duration: 10.2s;
          animation-delay: -3.7s;
        }
        @keyframes wrdm-note-breeze {
          0%, 100% { transform: rotate(var(--note-tilt)) translateY(0); }
          24% { transform: rotate(calc(var(--note-tilt) + .8deg)) translateY(-1px); }
          43% { transform: rotate(calc(var(--note-tilt) - .4deg)) translateY(0); }
          66% { transform: rotate(calc(var(--note-tilt) + 1.1deg)) translateY(-2px); }
          82% { transform: rotate(calc(var(--note-tilt) - .6deg)) translateY(-.5px); }
        }
        @media (hover: hover) {
          .wrdm-site .wrdm-date-note:hover { animation-play-state: paused; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wrdm-site .wrdm-date-note { animation: none !important; transform: rotate(var(--note-tilt)); }
        }
        .wrdm-site .wrdm-date-note:nth-child(3) h3 { margin-top: 0; }
        .wrdm-site .wrdm-date-note:nth-child(3) .wrdm-note-time { margin-top: .15rem; }
        @media (max-width: 899px) {
          .wrdm-site .wrdm-hero-intro { grid-template-columns: 1fr; gap: 1.75rem; }
          .wrdm-site .wrdm-key-dates { max-width: 620px; width: 100%; }
        }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-date-notes { grid-template-columns: 1fr; gap: .9rem; }
          .wrdm-site .wrdm-date-note:nth-child(3) { display: block; }
          .wrdm-site .wrdm-date-note:nth-child(3) h3 { margin-top: .4rem; }
          .wrdm-site .wrdm-date-note h3 { font-size: .9rem; }
          .wrdm-site .wrdm-note-time { font-size: .8rem; }
        }
        .wrdm-site .wrdm-hero-copy > .wrdm-eyebrow { display: flex; align-items: center; gap: 1rem; }
        .wrdm-site .wrdm-hero-copy > .wrdm-eyebrow::before { content: ""; width: 2.5rem; height: 1px; background: var(--gold); }
        .wrdm-site h1 {
          margin-top: 1.1rem; max-width: none;
          font-size: clamp(2.6rem, 4.5vw, 4.2rem); font-weight: 600;
          line-height: 1.12; letter-spacing: -.045em; text-wrap: balance;
        }
        .wrdm-site .wrdm-hero-tagline { margin-top: 1.2rem; font-size: 1.05rem; font-weight: 500; }
        .wrdm-site .wrdm-hero-description { margin-top: .8rem; max-width: 980px; color: var(--muted); font-size: .97rem; line-height: 1.8; }
        .wrdm-site .wrdm-actions { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 1.4rem; }
        .wrdm-site .wrdm-launch-date {
          display: inline-flex; flex-wrap: wrap; align-items: center; gap: .35rem .65rem;
          margin-top: 1.25rem; padding: .6rem 1rem; border: 1px solid #ded5bf;
          border-radius: .6rem; background: rgba(255,255,255,.85);
          color: var(--navy); font-size: .85rem; line-height: 1.6;
        }
        .wrdm-site .wrdm-launch-date strong { color: var(--gold); font-weight: 600; }
        .wrdm-site .wrdm-section { padding: 0 0 4.5rem; }
        .wrdm-site .wrdm-section-heading { margin-bottom: 1.5rem; }
        .wrdm-site h2 { font-size: clamp(1.9rem, 3.4vw, 2.7rem); font-weight: 600; line-height: 1.2; letter-spacing: -.035em; text-wrap: balance; }
        .wrdm-site .wrdm-section-heading h2 { margin-top: .75rem; }
        .wrdm-site .wrdm-course-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1.25rem; align-items: start; }
        .wrdm-site .wrdm-course {
          display: flex; flex-direction: column; padding: 2rem;
          background: rgba(255,255,255,.97);
          border: 1px solid rgba(146,112,32,.19); border-top: 3px solid #b4975b;
          border-radius: 1.3rem; box-shadow: 0 8px 32px rgba(23,35,56,.035);
        }
        .wrdm-site .wrdm-course h3 { margin-top: 1rem; font-size: 1.55rem; line-height: 1.3; letter-spacing: -.025em; font-weight: 600; }
        .wrdm-site .wrdm-course-subtitle { margin-top: .4rem; color: var(--gold); font-weight: 600; font-size: .95rem; }
        .wrdm-site .wrdm-course-audience { margin-top: 1.2rem; font-size: .95rem; line-height: 1.75; font-weight: 500; }
        .wrdm-site .wrdm-course-description { margin-top: .85rem; color: var(--muted); font-size: .9rem; line-height: 1.8; }
        .wrdm-site .wrdm-course ul { list-style: none; margin: 1.5rem 0 1.8rem; padding: 1.3rem 0 0; border-top: 1px solid #ede9e0; }
        .wrdm-site .wrdm-course li { position: relative; padding-left: 1rem; font-size: .87rem; line-height: 1.8; color: var(--muted); }
        .wrdm-site .wrdm-course li + li { margin-top: .6rem; }
        .wrdm-site .wrdm-course li::before { content: ""; position: absolute; left: 0; top: .65rem; width: 4px; height: 4px; border-radius: 50%; background: var(--gold); }
        .wrdm-site .wrdm-course-bottom { margin-top: auto; }
        .wrdm-site .wrdm-course-duration { font-size: .77rem; color: var(--gold); margin-bottom: 1rem; }
        .wrdm-site .wrdm-course .wrdm-button { width: 100%; }
        .wrdm-site .wrdm-steps { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 2.3rem; padding-top: 1.8rem; border-top: 1px solid rgba(146,112,32,.23); }
        .wrdm-site .wrdm-step-number { font-family: Georgia, serif; color: var(--gold); font-size: 2.5rem; line-height: 1; }
        .wrdm-site .wrdm-step h3 { margin-top: 1rem; font-size: 1.35rem; font-weight: 600; letter-spacing: -.02em; }
        .wrdm-site .wrdm-step p { margin-top: .75rem; color: var(--muted); font-size: .95rem; line-height: 1.8; max-width: 340px; }
        .wrdm-site .wrdm-teacher-panel { display: grid; grid-template-columns: 300px 1fr; align-items: center; gap: 3.5rem; padding: 2.5rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.18); border-radius: 1.5rem; box-shadow: 0 8px 32px rgba(23,35,56,.035); }
        .wrdm-site .wrdm-portrait { overflow: hidden; border-radius: 1rem; background: #f2efe7; border: 1px solid #e8e3d8; }
        .wrdm-site .wrdm-portrait img { display: block; width: 100%; height: auto; }
        .wrdm-site .wrdm-teacher-copy h2 { margin-top: .8rem; }
        .wrdm-site .wrdm-teacher-role { margin-top: .6rem; color: var(--gold); font-size: .9rem; }
        .wrdm-site .wrdm-teacher-bio { margin-top: 1.5rem; color: var(--muted); line-height: 1.9; font-size: 1rem; }
        .wrdm-site .wrdm-teacher-bio + .wrdm-teacher-bio { margin-top: 1rem; }
        .wrdm-site .wrdm-faq-layout { display: grid; grid-template-columns: 1fr 1.7fr; gap: 3rem; }
        .wrdm-site .wrdm-faq-list { border-top: 1px solid #dfd9cc; }
        .wrdm-site .wrdm-faq-list details { border-bottom: 1px solid #dfd9cc; background: rgba(253,252,249,.8); }
        .wrdm-site .wrdm-faq-list summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.4rem .25rem; list-style: none; cursor: pointer; font-size: .98rem; font-weight: 600; line-height: 1.6; }
        .wrdm-site .wrdm-faq-list summary::-webkit-details-marker { display: none; }
        .wrdm-site .wrdm-faq-list summary::after { content: "+"; color: var(--gold); font-size: 1.5rem; font-weight: 400; flex-shrink: 0; }
        .wrdm-site .wrdm-faq-list details[open] summary::after { content: "−"; }
        .wrdm-site .wrdm-faq-list details p { padding: 0 .25rem 1.5rem; font-size: .95rem; color: var(--muted); line-height: 1.9; }
        .wrdm-site .wrdm-register-panel { padding: 3.5rem 2rem; text-align: center; background: linear-gradient(135deg,#fff,#f5f2e9); border: 1px solid rgba(146,112,32,.24); border-radius: 1.5rem; }
        .wrdm-site .wrdm-register-panel h2 { margin-top: .9rem; }
        .wrdm-site .wrdm-form-frame { width: min(100%, 800px); margin: 1.5rem auto 0; overflow: hidden; border-radius: .8rem; background: #fff; }
        .wrdm-site .wrdm-form-frame iframe { display: block; width: 100%; height: 1850px; border: 0; }
        .wrdm-site .wrdm-form-help { margin: 1rem 0 0; font-size: .85rem; line-height: 1.7; color: var(--muted); }
        .wrdm-site .wrdm-form-help a { color: var(--gold); text-decoration: underline; text-underline-offset: 3px; }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-register-panel { padding-inline: .75rem; }
          .wrdm-site .wrdm-form-frame iframe { height: 2200px; }
        }
        .wrdm-site .wrdm-register-panel > p:not(.wrdm-eyebrow) { max-width: 600px; margin: 1.3rem auto 1.7rem; color: var(--muted); line-height: 1.85; }
        .wrdm-site .wrdm-footer { background: rgba(255,255,255,.97); border-top: 1px solid rgba(146,112,32,.2); padding: 2.5rem 0 1.5rem; }
        .wrdm-site .wrdm-footer-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 2rem; }
        .wrdm-site .wrdm-footer-description { margin-top: .6rem; color: var(--muted); font-size: .85rem; line-height: 1.8; }
        .wrdm-site .wrdm-footer-links { display: flex; flex-wrap: wrap; gap: .7rem 1.3rem; font-size: .82rem; color: var(--muted); }
        .wrdm-site .wrdm-footer-contact { display: block; margin-bottom: .9rem; font-size: .85rem; color: var(--muted); overflow-wrap: anywhere; }
        .wrdm-site .wrdm-footer-bottom { display: flex; justify-content: space-between; gap: 1.5rem; margin-top: 2rem; padding-top: 1.3rem; border-top: 1px solid #ece8de; }
        .wrdm-site .wrdm-copyright { color: var(--muted); font-size: .75rem; line-height: 1.8; }
        @media (max-width: 1279px) {
          .wrdm-site .wrdm-desktop-nav, .wrdm-site .wrdm-header-actions { display: none; }
          .wrdm-site .wrdm-menu-toggle { display: inline-flex; }
          .wrdm-site .wrdm-course { padding: 1.5rem; }
        }
        @media (min-width: 1280px) { .wrdm-site .wrdm-mobile-nav { display: none; } }
        @media (max-width: 899px) {
          .wrdm-site .wrdm-hero { display: block; padding-top: 7.5rem; }
          .wrdm-site .wrdm-course-grid { grid-template-columns: 1fr; }
          .wrdm-site .wrdm-course { padding: 2rem; }
          .wrdm-site .wrdm-course ul { display: grid; grid-template-columns: 1fr; }
          .wrdm-site .wrdm-teacher-panel { grid-template-columns: 220px 1fr; gap: 2rem; padding: 2rem; }
          .wrdm-site .wrdm-faq-layout { grid-template-columns: 1fr; gap: 0; }
        }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-container { width: calc(100% - 2.5rem); }
          .wrdm-site .wrdm-header-row { min-height: 74px; }
          .wrdm-site .wrdm-hero { padding: 6.7rem 0 2.5rem; }
          .wrdm-site h1 { font-size: clamp(2.3rem,9vw,3.4rem); }
          .wrdm-site .wrdm-hero-copy > .wrdm-eyebrow { font-size: .62rem; letter-spacing: .12em; gap: .6rem; }
          .wrdm-site .wrdm-hero-copy > .wrdm-eyebrow::before { width: 1.5rem; }
          .wrdm-site .wrdm-actions { flex-direction: column; align-items: stretch; }
          .wrdm-site .wrdm-section { padding-bottom: 4rem; }
          .wrdm-site .wrdm-course { padding: 1.5rem; }
          .wrdm-site .wrdm-steps { grid-template-columns: 1fr; gap: 1rem; }
          .wrdm-site .wrdm-step { display: grid; grid-template-columns: 3rem 1fr; column-gap: 1rem; }
          .wrdm-site .wrdm-step-number { grid-row: span 3; }
          .wrdm-site .wrdm-step > :not(.wrdm-step-number) { grid-column: 2; }
          .wrdm-site .wrdm-step h3 { margin-top: 0; }
          .wrdm-site .wrdm-step p { max-width: none; }
          .wrdm-site .wrdm-teacher-panel { grid-template-columns: 1fr; gap: 1.8rem; padding: 1.5rem; }
          .wrdm-site .wrdm-portrait { width: min(100%,280px); }
          .wrdm-site .wrdm-register-panel { padding: 2.5rem .75rem; }
          .wrdm-site .wrdm-footer-top, .wrdm-site .wrdm-footer-bottom { flex-direction: column; }
        }

        .wrdm-site .wrdm-course-board { margin-top: .8rem; font-size: .78rem; line-height: 1.6; color: var(--muted); }
        .wrdm-site .wrdm-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
        .wrdm-site .wrdm-outline, .wrdm-site .wrdm-timetable { border-top: 1px solid #e5dfd2; }
        .wrdm-site .wrdm-outline summary, .wrdm-site .wrdm-timetable summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 0; cursor: pointer; list-style: none; font-size: .88rem; font-weight: 600; line-height: 1.6; }
        .wrdm-site .wrdm-outline summary::-webkit-details-marker, .wrdm-site .wrdm-timetable summary::-webkit-details-marker { display: none; }
        .wrdm-site .wrdm-outline summary::after, .wrdm-site .wrdm-timetable summary::after { content: '+'; color: var(--gold); font-size: 1.3rem; flex-shrink: 0; }
        .wrdm-site details.wrdm-outline[open] summary::after, .wrdm-site details.wrdm-timetable[open] summary::after { content: '−'; }
        .wrdm-site .wrdm-outline ol { list-style: none; padding: 0; margin: 0; }
        .wrdm-site .wrdm-outline ol li { display: grid; grid-template-columns: 3.7rem 1fr; gap: .75rem; padding: .9rem 0; border-top: 1px solid #eeeae1; }
        .wrdm-site .wrdm-outline ol li + li { margin-top: 0; }
        .wrdm-site .wrdm-outline ol li::before { content: none; }
        .wrdm-site .wrdm-week-label { color: var(--gold); font-size: .77rem; font-weight: 600; }
        .wrdm-site .wrdm-outline h4 { margin: 0; font-size: .87rem; color: var(--navy); font-weight: 600; line-height: 1.6; }
        .wrdm-site .wrdm-outline li p { margin-top: .3rem; font-size: .83rem; line-height: 1.7; }
        .wrdm-site .wrdm-outline-test, .wrdm-site .wrdm-timetable > p { padding: .8rem 0 1rem; color: var(--muted); font-size: .8rem; line-height: 1.8; }
        .wrdm-site .wrdm-timetable dl { margin: 0; font-size: .83rem; line-height: 1.7; }
        .wrdm-site .wrdm-timetable dl > div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .3rem 1rem; padding: .6rem 0; }
        .wrdm-site .wrdm-timetable dt { font-weight: 600; }
        .wrdm-site .wrdm-timetable dd { margin: 0; color: var(--muted); }
        .wrdm-site .wrdm-course-bottom { padding-top: 1.3rem; }
        .wrdm-site .wrdm-course-duration { line-height: 1.9; }
        .wrdm-site .wrdm-follow-on { margin-top: 1.5rem; padding: 1.5rem 1.75rem; border-left: 3px solid #b4975b; background: rgba(255,255,255,.88); border-radius: 0 .8rem .8rem 0; }
        .wrdm-site .wrdm-follow-on h3 { font-size: 1.15rem; font-weight: 600; }
        .wrdm-site .wrdm-follow-on p { margin-top: .6rem; color: var(--muted); font-size: .9rem; line-height: 1.85; max-width: 1050px; }
        .wrdm-site .wrdm-intro-panel { padding: 2rem; background: rgba(255,255,255,.94); border: 1px solid #ded5bf; border-radius: 1.3rem; }
        .wrdm-site .wrdm-intro-panel h2 { font-size: clamp(1.6rem,2.6vw,2.2rem); }
        .wrdm-site .wrdm-section-description { margin-top: .8rem; max-width: 980px; color: var(--muted); font-size: .93rem; line-height: 1.85; }
        .wrdm-site .wrdm-intro-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1.5rem; }
        .wrdm-site .wrdm-intro-grid article { padding-top: 1.1rem; border-top: 1px solid #e6dfcf; }
        .wrdm-site .wrdm-intro-grid h3 { margin-top: .65rem; font-size: 1.05rem; font-weight: 600; line-height: 1.5; }
        .wrdm-site .wrdm-intro-grid article > p:last-child { margin-top: .75rem; font-size: .87rem; color: var(--muted); line-height: 1.9; }
        .wrdm-site .wrdm-intro-note { margin: 1.4rem 0 1rem; color: var(--muted); font-size: .82rem; line-height: 1.8; }
        .wrdm-site .wrdm-assessment-note { margin-top: 1.7rem; padding-top: 1.2rem; border-top: 1px solid #ded5bf; font-size: .9rem; color: var(--muted); line-height: 1.85; }
        .wrdm-site .wrdm-assessment-note strong { color: var(--navy); }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-intro-panel { padding: 1.5rem; }
          .wrdm-site .wrdm-intro-grid { grid-template-columns: 1fr; gap: 1.1rem; }
          .wrdm-site .wrdm-intro-panel .wrdm-button { width: 100%; }
        }
        /* New styles for the short-course pages. */
        .wrdm-site .wrdm-inline-link { color: var(--gold); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        .wrdm-site .wrdm-unit-steps { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.4rem; }
        .wrdm-site .wrdm-unit-steps a { display: inline-flex; align-items: center; gap: .55rem; padding: .55rem .95rem; border: 1px solid #ded5bf; border-radius: 2rem; background: #fff; font-size: .88rem; font-weight: 600; }
        .wrdm-site .wrdm-unit-steps a:hover { border-color: var(--gold); }
        .wrdm-site .wrdm-unit-steps span { display: inline-flex; align-items: center; justify-content: center; width: 1.5rem; height: 1.5rem; border-radius: 50%; background: #f4e9ca; color: var(--gold); font-size: .8rem; }
        .wrdm-site .wrdm-ideas { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem; align-items: start; }
        .wrdm-site .wrdm-idea { background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.19); border-left: 4px solid #b4975b; border-radius: 1rem; box-shadow: 0 6px 18px rgba(23,35,61,.05); transition: box-shadow .2s ease, transform .2s ease; }
        .wrdm-site .wrdm-idea:hover { box-shadow: 0 10px 24px rgba(23,35,61,.1); transform: translateY(-1px); }
        .wrdm-site .wrdm-idea[open] { transform: none; border-left-color: #17233d; }
        .wrdm-site .wrdm-idea summary { list-style: none; display: flex; align-items: center; gap: .9rem; min-height: 4.75rem; padding: 1rem 1.25rem; cursor: pointer; }
        .wrdm-site .wrdm-idea summary::-webkit-details-marker { display: none; }
        .wrdm-site .wrdm-idea summary:focus-visible { outline: 2px solid #b4975b; outline-offset: 2px; border-radius: 1rem; }
        .wrdm-site .wrdm-idea-number { flex: none; display: grid; place-items: center; width: 2.1rem; height: 2.1rem; border-radius: 999px; background: #17233d; color: #fff; font-weight: 700; font-size: .9rem; }
        .wrdm-site .wrdm-idea-title { flex: 1; font-size: 1rem; font-weight: 650; line-height: 1.35; }
        .wrdm-site .wrdm-idea-toggle { flex: none; width: 1.6rem; height: 1.6rem; border-radius: 999px; border: 1px solid rgba(146,112,32,.35); position: relative; }
        .wrdm-site .wrdm-idea-toggle::before, .wrdm-site .wrdm-idea-toggle::after { content: ""; position: absolute; left: 50%; top: 50%; width: .7rem; height: 2px; background: #927020; transform: translate(-50%, -50%); transition: transform .2s ease; }
        .wrdm-site .wrdm-idea-toggle::after { transform: translate(-50%, -50%) rotate(90deg); }
        .wrdm-site .wrdm-idea[open] .wrdm-idea-toggle::after { transform: translate(-50%, -50%) rotate(0deg); }
        .wrdm-site .wrdm-idea-body { padding: 0 1.25rem 1.25rem 1.25rem; border-top: 1px dashed rgba(146,112,32,.25); padding-top: 1rem; }
        .wrdm-site .wrdm-idea-body p { margin-top: .5rem; color: var(--muted); font-size: .95rem; line-height: 1.75; }
        .wrdm-site .wrdm-idea-body .katex-display { margin: .6rem 0; overflow-x: auto; overflow-y: hidden; }
        @media (max-width: 640px) { .wrdm-site .wrdm-ideas { grid-template-columns: 1fr; } .wrdm-site .wrdm-idea-body { padding-left: 1.25rem; padding-right: 1.25rem; } }
        .wrdm-site .wrdm-questions { display: grid; gap: 1.6rem; }
        .wrdm-site .wrdm-question { overflow: hidden; background: rgba(255,255,255,.98); border: 1px solid rgba(23,35,56,.18); border-radius: 1.1rem; box-shadow: 0 8px 32px rgba(23,35,56,.035); }
        .wrdm-site .wrdm-question-head { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem 1rem; padding: .85rem 1.5rem; background: var(--navy); color: #fff; font-weight: 700; font-size: .92rem; }
        .wrdm-site .wrdm-question-title { font-weight: 500; opacity: .9; }
        .wrdm-site .wrdm-challenge { padding: .15rem .55rem; border-radius: .35rem; background: #e8a33d; color: var(--navy); font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; }
        .wrdm-site .wrdm-question-body { display: grid; grid-template-columns: minmax(0,1.5fr) minmax(0,1fr); gap: 1.5rem; align-items: center; padding: 1.4rem 1.5rem .6rem; }
        .wrdm-site .wrdm-question-stem p { line-height: 1.85; font-size: .97rem; }
        .wrdm-site .wrdm-question-stem p + p { margin-top: .7rem; }
        .wrdm-site .wrdm-question-stem .wrdm-g-note { margin-top: .8rem; color: var(--muted); font-size: .82rem; }
        .wrdm-site .wrdm-question-diagram img { display: block; width: 100%; max-width: 340px; height: auto; margin-inline: auto; }
        .wrdm-site .wrdm-setup { margin: .4rem 1.5rem 0; border: 1px dashed #ded5bf; border-radius: .7rem; background: #fdfcf9; }
        .wrdm-site .wrdm-setup summary { cursor: pointer; padding: .65rem .9rem; font-size: .87rem; font-weight: 600; color: var(--gold); }
        .wrdm-site .wrdm-setup > div { padding: 0 .9rem .8rem; color: var(--muted); font-size: .92rem; line-height: 1.8; }
        .wrdm-site .wrdm-part { margin: 0 1.5rem; padding: 1.1rem 0; border-top: 1px solid #eeeae1; }
        .wrdm-site .wrdm-setup + .wrdm-part, .wrdm-site .wrdm-question-body + .wrdm-part { border-top: 0; }
        .wrdm-site .wrdm-question .wrdm-part:last-child { padding-bottom: 1.5rem; }
        .wrdm-site .wrdm-part-prompt { display: flex; gap: .7rem; line-height: 1.8; font-size: .97rem; }
        .wrdm-site .wrdm-part-label { color: var(--gold); font-weight: 700; flex-shrink: 0; }
        .wrdm-site .wrdm-answer-row { display: flex; flex-wrap: wrap; align-items: center; gap: .7rem; margin: .8rem 0 0 2rem; }
        .wrdm-site .wrdm-answer { display: inline-flex; align-items: center; gap: .55rem; padding: .3rem .35rem .3rem .8rem; border: 1.5px solid #d8dce2; border-radius: .7rem; background: #fff; }
        .wrdm-site .wrdm-answer.is-correct { border-color: #2e9e4f; background: #eef8f1; }
        .wrdm-site .wrdm-answer.is-wrong { border-color: #c2413b; background: #fbefee; }
        .wrdm-site .wrdm-answer-label { font-size: .92rem; white-space: nowrap; }
        .wrdm-site .wrdm-answer input, .wrdm-site .wrdm-answer select { min-width: 0; width: 12rem; padding: .5rem .6rem; border: 0; background: transparent; font: inherit; font-size: .95rem; color: var(--navy); outline: none; }
        .wrdm-site .wrdm-answer:focus-within { border-color: var(--gold); }
        .wrdm-site .wrdm-check { min-height: 42px; padding: .55rem 1.3rem; }
        .wrdm-site .wrdm-feedback { margin: .7rem 0 0 2rem; padding: .55rem .85rem; border-radius: .55rem; background: #fbefee; color: #8f2c27; font-size: .88rem; font-weight: 600; }
        .wrdm-site .wrdm-feedback.is-correct { background: #eef8f1; color: #1f6b36; }
        .wrdm-site .wrdm-feedback-note { margin: .6rem 0 0 2rem; color: var(--muted); font-size: .83rem; }
        .wrdm-site .wrdm-scheme-toggle { margin: .7rem 0 0 2rem; padding: 0; border: 0; background: none; color: var(--gold); font: inherit; font-size: .9rem; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .wrdm-site .wrdm-scheme { margin: .8rem 0 0 2rem; padding: 1rem 1.2rem; border-left: 3px solid #b4975b; border-radius: 0 .7rem .7rem 0; background: #f8f5ec; font-size: .93rem; line-height: 1.8; }
        .wrdm-site .wrdm-scheme p + p, .wrdm-site .wrdm-scheme p + div, .wrdm-site .wrdm-scheme div + p { margin-top: .5rem; }
        .wrdm-site .wrdm-math-block { overflow-x: auto; }
        @media (max-width: 899px) {
          .wrdm-site .wrdm-question-body { grid-template-columns: 1fr; }
        }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-question-head, .wrdm-site .wrdm-question-body { padding-inline: 1rem; }
          .wrdm-site .wrdm-part { margin-inline: 1rem; }
          .wrdm-site .wrdm-setup { margin-inline: 1rem; }
          .wrdm-site .wrdm-answer-row, .wrdm-site .wrdm-feedback, .wrdm-site .wrdm-feedback-note, .wrdm-site .wrdm-scheme-toggle, .wrdm-site .wrdm-scheme { margin-left: 0; }
          .wrdm-site .wrdm-answer { width: 100%; }
          .wrdm-site .wrdm-answer input, .wrdm-site .wrdm-answer select { width: 100%; }
        }
        .wrdm-site .wrdm-price-was { color: var(--muted); font-size: .78em; font-weight: 500; white-space: nowrap; }
        .wrdm-site .wrdm-price-tag small.wrdm-price-was { text-transform: none; letter-spacing: 0; font-size: .72rem; }
        .wrdm-site .wrdm-early-bird { display: inline-block; margin-top: .9rem; padding: .45rem .85rem; border-radius: .5rem; background: #f4e9ca; color: var(--navy); font-size: .85rem; font-weight: 600; }
        .wrdm-site .wrdm-results { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1.25rem; }
        .wrdm-site .wrdm-result { padding: 1.8rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.19); border-top: 3px solid #b4975b; border-radius: 1.2rem; }
        .wrdm-site .wrdm-result-figure { font-family: Georgia, serif; color: var(--gold); font-size: clamp(2.4rem, 4vw, 3.4rem); line-height: 1.05; }
        .wrdm-site .wrdm-result-label { margin-top: .8rem; font-size: 1rem; font-weight: 600; line-height: 1.6; }
        .wrdm-site .wrdm-result-source { margin-top: .6rem; color: var(--muted); font-size: .8rem; }
        @media (max-width: 899px) { .wrdm-site .wrdm-results { grid-template-columns: 1fr; } }
        .wrdm-site .wrdm-contact-panel { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem 3rem; padding: 2.2rem 2.5rem; background: rgba(255,255,255,.97); border: 1px solid rgba(146,112,32,.24); border-left: 4px solid #b4975b; border-radius: 1.3rem; }
        .wrdm-site .wrdm-contact-panel h2 { margin-top: .6rem; font-size: clamp(1.6rem, 2.6vw, 2.1rem); }
        .wrdm-site .wrdm-contact-panel p:not(.wrdm-eyebrow) { margin-top: .7rem; max-width: 620px; color: var(--muted); line-height: 1.8; font-size: .95rem; }
        .wrdm-site .wrdm-contact-actions { display: flex; flex-direction: column; align-items: center; gap: .6rem; }
        .wrdm-site .wrdm-contact-email { color: var(--gold); font-weight: 600; font-size: .95rem; text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
        @media (max-width: 639px) { .wrdm-site .wrdm-contact-panel { padding: 1.5rem; } .wrdm-site .wrdm-contact-actions { width: 100%; } .wrdm-site .wrdm-contact-actions .wrdm-button { width: 100%; } }
        .wrdm-site .wrdm-materials-grid { row-gap: 1.8rem; }
        @media (min-width: 1024px) { .wrdm-site .wrdm-materials-grid { grid-template-columns: repeat(4,minmax(0,1fr)); } }
        @media (min-width: 640px) and (max-width: 899px) { .wrdm-site .wrdm-materials-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
        .wrdm-site .wrdm-page-hero { padding: 8.5rem 0 2.5rem; }
        .wrdm-site .wrdm-page-hero h1 { font-size: clamp(2.2rem, 4vw, 3.4rem); }
        .wrdm-site .wrdm-page-hero .wrdm-hero-description { margin-top: 1rem; }
        .wrdm-site .wrdm-card {
          padding: 2rem; background: rgba(255,255,255,.97);
          border: 1px solid rgba(146,112,32,.19); border-radius: 1.3rem;
          box-shadow: 0 8px 32px rgba(23,35,56,.035);
        }
        .wrdm-site .wrdm-course-grid-3 { grid-template-columns: repeat(2,minmax(0,1fr)); align-items: stretch; }
        .wrdm-site .wrdm-price-row { display: flex; flex-wrap: wrap; gap: .6rem; margin: 1.2rem 0 1.4rem; }
        .wrdm-site .wrdm-price-tag { display: inline-flex; flex-direction: column; padding: .6rem .9rem; border: 1px solid #ded5bf; border-radius: .7rem; background: #fdfcf9; min-width: 7.5rem; }
        .wrdm-site .wrdm-price-tag small { color: var(--muted); font-size: .72rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
        .wrdm-site .wrdm-price-tag strong { margin-top: .15rem; font-size: 1.35rem; color: var(--navy); font-weight: 650; }
        .wrdm-site .wrdm-price-tag small.wrdm-price-aed { margin-top: .1rem; text-transform: none; letter-spacing: 0; font-size: .78rem; color: var(--gold); }
        .wrdm-site .wrdm-price-aed-inline { color: var(--muted); font-weight: 500; font-size: .9em; white-space: nowrap; }
        .wrdm-site .wrdm-price-tag.is-full { background: #f7efd9; border-color: rgba(146,112,32,.35); }
        .wrdm-site .wrdm-table-wrap { overflow-x: auto; border: 1px solid #e5dfd2; border-radius: 1rem; background: rgba(255,255,255,.97); }
        .wrdm-site .wrdm-table { width: 100%; border-collapse: collapse; font-size: .9rem; line-height: 1.6; }
        .wrdm-site .wrdm-table th, .wrdm-site .wrdm-table td { padding: .85rem 1.1rem; text-align: left; border-bottom: 1px solid #eeeae1; vertical-align: top; }
        .wrdm-site .wrdm-table thead th { background: #f5f2e9; font-size: .78rem; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); }
        .wrdm-site .wrdm-table tbody tr:last-child th, .wrdm-site .wrdm-table tbody tr:last-child td { border-bottom: 0; }
        .wrdm-site .wrdm-table td.is-center, .wrdm-site .wrdm-table th.is-center { text-align: center; }
        .wrdm-site .wrdm-tick { color: var(--gold); font-weight: 700; }
        .wrdm-site .wrdm-cross { color: #b8bec8; }
        .wrdm-site .wrdm-table-note { margin-top: .9rem; color: var(--muted); font-size: .85rem; line-height: 1.8; }
        .wrdm-site .wrdm-steps-5 { grid-template-columns: repeat(5,minmax(0,1fr)); gap: 1.5rem; }
        .wrdm-site .wrdm-two-col { display: grid; grid-template-columns: 1.4fr 1fr; gap: 1.5rem; align-items: start; }
        .wrdm-site .wrdm-card h2 { font-size: clamp(1.4rem, 2.2vw, 1.8rem); }
        .wrdm-site .wrdm-card h3 { font-size: 1.15rem; font-weight: 600; }
        .wrdm-site .wrdm-card .wrdm-outline ol li { padding: .9rem 0; }
        .wrdm-site .wrdm-option { display: flex; flex-direction: column; gap: .4rem; padding: 1.2rem 0; border-top: 1px solid #eeeae1; }
        .wrdm-site .wrdm-option:first-of-type { border-top: 0; }
        .wrdm-site .wrdm-option p { color: var(--muted); font-size: .87rem; line-height: 1.7; }
        .wrdm-site .wrdm-option .wrdm-button { margin-top: .6rem; }
        .wrdm-site .wrdm-video-topic + .wrdm-video-topic { margin-top: 3rem; }
        .wrdm-site .wrdm-video-topic h3 { margin-top: .4rem; font-size: 1.4rem; font-weight: 600; }
        .wrdm-site .wrdm-video-group-label { margin: 1.6rem 0 .8rem; font-size: .8rem; font-weight: 700; color: var(--gold); letter-spacing: .12em; text-transform: uppercase; }
        .wrdm-site .wrdm-video-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1.25rem; }
        .wrdm-site .wrdm-video { overflow: hidden; background: #fff; border: 1px solid #e5dfd2; border-radius: 1rem; }
        .wrdm-site .wrdm-video-frame { position: relative; aspect-ratio: 16 / 9; background: #f2efe7; display: flex; align-items: center; justify-content: center; color: var(--muted); font-size: .85rem; }
        .wrdm-site .wrdm-video-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .wrdm-site .wrdm-video p { padding: .9rem 1rem; font-size: .9rem; font-weight: 600; line-height: 1.5; }
        .wrdm-site .wrdm-enrol-steps { counter-reset: enrol; list-style: none; padding: 0; margin: 1.2rem 0 0; }
        .wrdm-site .wrdm-enrol-steps li { counter-increment: enrol; position: relative; padding: 0 0 1rem 2.6rem; color: var(--muted); line-height: 1.8; font-size: .95rem; }
        .wrdm-site .wrdm-enrol-steps li::before { content: counter(enrol); position: absolute; left: 0; top: .1rem; width: 1.8rem; height: 1.8rem; border-radius: 50%; background: #f4e9ca; color: var(--gold); font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: .85rem; }
        .wrdm-site .wrdm-enrol-steps strong { color: var(--navy); }
        @media (max-width: 1279px) {
          .wrdm-site .wrdm-course-grid-3 { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .wrdm-site .wrdm-steps-5 { grid-template-columns: repeat(3,minmax(0,1fr)); }
        }
        @media (max-width: 899px) {
          .wrdm-site .wrdm-course-grid-3, .wrdm-site .wrdm-two-col { grid-template-columns: 1fr; }
          .wrdm-site .wrdm-video-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .wrdm-site .wrdm-page-hero { padding-top: 7.5rem; }
        }
        @media (max-width: 639px) {
          .wrdm-site .wrdm-steps-5 { grid-template-columns: 1fr; }
          .wrdm-site .wrdm-video-grid { grid-template-columns: 1fr; }
          .wrdm-site .wrdm-card { padding: 1.4rem; }
          .wrdm-site .wrdm-page-hero { padding-top: 6.7rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wrdm-site *, .wrdm-site *::before, .wrdm-site *::after { animation: none !important; transition: none !important; }
        }
      `}</style>

      <header className="wrdm-header">
        <div className="wrdm-container wrdm-header-row">
          <a href="/" className="wrdm-brand wrdm-brand-with-logo" aria-label="We Really Do Maths home" onClick={() => setMobileMenuOpen(false)}>
            <Image src="/wrdm-logo.png" alt="" width={837} height={817} sizes="(max-width: 1279px) 48px, 56px" />
            <span>#WRDM</span>
          </a>
          <nav ref={navRef} className="wrdm-desktop-nav" aria-label="Main navigation">
            {navigation.map((item) =>
              item.groups ? (
                <div key={item.label} className={`wrdm-nav-item${openMenu === item.label ? " is-open" : ""}`}
                  onMouseLeave={() => setOpenMenu((m) => (m === item.label ? null : m))}>
                  <button type="button" className="wrdm-nav-trigger" aria-expanded={openMenu === item.label}
                    aria-controls={`wrdm-menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}>
                    {item.label}<Chevron />
                  </button>
                  <div id={`wrdm-menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`} className="wrdm-nav-panel">
                    {item.groups.map((group, i) => (
                      <div key={i} className={`wrdm-nav-group${group.heading ? "" : " wrdm-nav-group-plain"}`}>
                        {group.heading && <p className="wrdm-nav-heading">{group.heading}</p>}
                        {group.links.map((link) => (
                          <a key={link.href} href={link.href} onClick={() => setOpenMenu(null)}>
                            <span>{link.label}</span>
                            {link.note && <small>{link.note}</small>}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <a key={item.label} href={item.href} className="wrdm-nav-link">{item.label}</a>
              ),
            )}
          </nav>
          <div className="wrdm-header-actions">
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Course enquiry")}`} className="wrdm-button wrdm-secondary">Email Me</a>
            <a href="/enrol" className="wrdm-button wrdm-primary wrdm-header-apply">Enrol</a>
          </div>
          <button type="button" className="wrdm-button wrdm-secondary wrdm-menu-toggle"
            aria-expanded={mobileMenuOpen} aria-controls="wrdm-mobile-menu"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}>
            {mobileMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav id="wrdm-mobile-menu" className="wrdm-mobile-nav" aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMobileMenuOpen(false);
                document.querySelector<HTMLButtonElement>(".wrdm-menu-toggle")?.focus();
              }
            }}>
            <div className="wrdm-container wrdm-mobile-links">
              {navigation.map((item) =>
                item.groups ? (
                  <div key={item.label} className="wrdm-mobile-section">
                    <button type="button" className="wrdm-mobile-trigger" aria-expanded={mobileSection === item.label}
                      onClick={() => setMobileSection((m) => (m === item.label ? null : item.label))}>
                      {item.label}<Chevron />
                    </button>
                    {mobileSection === item.label && (
                      <div className="wrdm-mobile-panel">
                        {item.groups.map((group, i) => (
                          <div key={i}>
                            {group.heading && <p className="wrdm-nav-heading">{group.heading}</p>}
                            {group.links.map((link) => (
                              <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>{link.label}</a>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a key={item.label} href={item.href} className="wrdm-mobile-link" onClick={() => setMobileMenuOpen(false)}>{item.label}</a>
                ),
              )}
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Course enquiry")}`} className="wrdm-button wrdm-secondary">Email Me</a>
              <a href="/enrol" className="wrdm-button wrdm-primary" onClick={() => setMobileMenuOpen(false)}>Enrol</a>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="wrdm-content">
        {children}
      </main>

      <footer className="wrdm-footer">
        <div className="wrdm-container">
          <div className="wrdm-footer-top">
            <div>
              <a href="/" className="wrdm-brand">#WeReallyDoMaths</a>
              <p className="wrdm-footer-description">Short online maths courses from KS3 to International A Level: videos, practice, live lessons and feedback.</p>
            </div>
            <div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="wrdm-footer-contact">Contact: {CONTACT_EMAIL}</a>
              <div className="wrdm-footer-links">
                {YOUTUBE_CHANNEL_URL && <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">YouTube</a>}
                <a href="https://www.instagram.com/wereallydomaths.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://www.tiktok.com/@wereallydomaths.com" target="_blank" rel="noopener noreferrer">TikTok</a>
              </div>
            </div>
          </div>
          <div className="wrdm-footer-bottom">
            <p className="wrdm-copyright">© 2026 #WeReallyDoMaths. All rights reserved.</p>
            <nav className="wrdm-footer-links" aria-label="More">
              <a href="/parents">For Parents</a>
              <a href="/free-resources/teachers">For Teachers</a>
              <a href="/#how">How It Works</a>
              <a href="/#teacher">About Me</a>
              <a href="/#faq">FAQ</a>
            </nav>
            <nav className="wrdm-footer-links" aria-label="Policies">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms-and-conditions">Terms and Conditions</a>
              <a href="/refund-policy">Refund Policy</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
