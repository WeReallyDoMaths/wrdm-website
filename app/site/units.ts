// Unit packages: videos, key ideas and interactive practice for one topic.
// Text uses $...$ for inline maths. A line that starts and ends with $$ is shown as displayed maths.

import type { AnswerSpec } from "./checkAnswer";

export type AnswerBox = { label?: string; spec: AnswerSpec; hint?: string };

export type QuestionPart = {
  label: string;
  prompt: string;
  // Boxes to type into. Leave empty for "show" or "explain" parts, which are checked against the mark scheme.
  answers: AnswerBox[];
  markScheme: string[];
};

export type Question = {
  number: number;
  title: string;
  challenge?: boolean;
  stem: string[];
  diagram: { src: string; alt: string; width: number; height: number };
  setup?: string[];
  parts: QuestionPart[];
};

export type KeyIdea = { title: string; lines: string[] };

export type Unit = {
  slug: string;
  course: string;
  courseSlug: string;
  title: string;
  intro: string;
  videoTopic: string;
  pdf: string;
  keyIdeas: KeyIdea[];
  questions: Question[];
};

const G = 9.8;

export const units: Unit[] = [
  {
    slug: "statics-of-a-particle",
    course: "International A Level Mechanics 1 (WME01)",
    courseSlug: "ial-mechanics-1",
    title: "Statics of a Particle",
    intro:
      "Everything for this unit in one place: watch the videos, read the key ideas, then try the practice questions. Type your answers to check them, and open the mark scheme when you are ready.",
    videoTopic: "Statics of a particle",
    pdf: "/units/statics/statics-key-ideas-and-practice.pdf",
    keyIdeas: [
      {
        title: "1. Equilibrium",
        lines: [
          "A particle in equilibrium has zero resultant force. Resolve in two directions and write each as left = right:",
          "$\\mathrm{R}(\\rightarrow)$: forces to the right $=$ forces to the left",
          "$\\mathrm{R}(\\uparrow)$: forces up $=$ forces down",
          "On a slope, resolve $\\mathrm{R}(\\parallel)$ along the slope and $\\mathrm{R}(\\perp)$ perpendicular to it. Take the positive direction as the direction of (possible) motion; with no motion, take right or up.",
        ],
      },
      {
        title: "2. Draw every force first",
        lines: [
          "Weight $mg$ acts vertically down, with $g = 9.8\\ \\mathrm{m\\,s^{-2}}$.",
          "Normal reaction $R$ is perpendicular to the surface. Tension $T$ acts along the string, away from the particle. A thrust acts along a rod, towards the particle. Friction $F$ acts along the surface, against the motion.",
          "Then draw the components as broken lines with the angles labelled.",
        ],
      },
      {
        title: "3. Resolving with a force triangle",
        lines: [
          "The side adjacent to $\\theta$ is $F\\cos\\theta$. The side opposite $\\theta$ is $F\\sin\\theta$.",
          "The triangle can be drawn differently: $\\theta$ to the horizontal is $90^\\circ - \\theta$ to the vertical, so $F\\cos\\theta = F\\sin(90^\\circ - \\theta)$. Same values, different labels.",
        ],
      },
      {
        title: "4. Exact values: never find the angle",
        lines: [
          "If $\\tan\\alpha = \\tfrac34$, the 3-4-5 triangle gives $\\sin\\alpha = \\tfrac35$ and $\\cos\\alpha = \\tfrac45$.",
          "If $\\tan\\alpha = \\tfrac{5}{12}$, the 5-12-13 triangle gives $\\sin\\alpha = \\tfrac{5}{13}$ and $\\cos\\alpha = \\tfrac{12}{13}$.",
          "Read $\\sin\\alpha$ and $\\cos\\alpha$ straight off the triangle and keep them exact.",
        ],
      },
      {
        title: "5. Slopes",
        lines: [
          "The weight has components $mg\\sin\\alpha$ down the slope and $mg\\cos\\alpha$ into the slope.",
          "To find the angle, draw a broken horizontal through the particle, use parallel lines and angle facts, then rub it out.",
          "Trap: $R = mg\\cos\\alpha$ only when no other force has a component perpendicular to the slope.",
        ],
      },
      {
        title: "6. Friction: the friction meter",
        lines: [
          "$0 \\le F \\le \\mu R$. On the point of moving (limiting equilibrium), $F = \\mu R$.",
          "Direction: imagine there is no friction. Which way would it move? Friction acts the other way.",
          "Find $R$ first. A pull at an angle changes $R$, so $R \\ne mg$. On a slope with no other forces, a particle stays at rest only if $\\tan\\alpha \\le \\mu$.",
        ],
      },
      {
        title: "7. Strings and pulleys",
        lines: [
          "Light string: the tension is the same throughout. Smooth pulley: the tension is the same on both sides. Inextensible: the particles move together.",
          "Write an equation for each particle separately, each in its own direction of motion.",
        ],
      },
      {
        title: "8. Two unknowns: $T$ and $\\theta$",
        lines: [
          "From $T\\sin\\theta = a$ and $T\\cos\\theta = b$, divide: $\\tan\\theta = \\dfrac{a}{b}$. Find $\\theta$, then substitute back to find $T$.",
        ],
      },
      {
        title: "9. Answers and assumptions",
        lines: [
          "With $g = 9.8$, give answers to 2 or 3 s.f. (both accepted). Keep working exact, e.g. $\\tfrac{24g}{13}$, until the end.",
          "Say where you use each modelling assumption: particle, light, inextensible, smooth, rough. You never need the sine rule, cosine rule or Lami's theorem. Resolve.",
        ],
      },
    ],
    questions: [
      {
        number: 1,
        title: "Resolving with exact values",
        stem: [
          "A particle is in equilibrium under three forces: a force of $20$ N acting at $30^\\circ$ above the horizontal, to the right; a force of $P$ N acting at angle $\\alpha$ above the horizontal, to the left, where $\\tan\\alpha = \\tfrac34$; and a force of $Q$ N acting vertically downwards.",
        ],
        diagram: { src: "/units/statics/q1.png", alt: "Forces of 20 N at 30 degrees above the horizontal to the right, P N at angle alpha above the horizontal to the left, and Q N vertically down.", width: 597, height: 462 },
        setup: [
          "$P$ is at $\\alpha$ to the horizontal with $\\tan\\alpha = \\tfrac34$, so from the 3-4-5 triangle $\\sin\\alpha = \\tfrac35$ and $\\cos\\alpha = \\tfrac45$.",
          "The $20$ N force has components $20\\cos30^\\circ$ (horizontal, adjacent) and $20\\sin30^\\circ$ (vertical, opposite).",
        ],
        parts: [
          {
            label: "a",
            prompt: "Find the exact value of $P$.",
            answers: [{ label: "$P =$", spec: { kind: "number", value: (25 * Math.sqrt(3)) / 2 }, hint: "e.g. 25√3/2 or 21.7" }],
            markScheme: [
              "$\\mathrm{R}(\\rightarrow)$: $20\\cos30^\\circ = P\\cos\\alpha$",
              "$$20\\times\\frac{\\sqrt3}{2} = \\frac45 P \\;\\Longrightarrow\\; 10\\sqrt3 = \\frac45 P \\;\\Longrightarrow\\; P = \\frac{25\\sqrt3}{2}\\ (\\approx 21.7\\text{ N})$$",
            ],
          },
          {
            label: "b",
            prompt: "Find the exact value of $Q$, and give $Q$ to 3 significant figures.",
            answers: [{ label: "$Q =$", spec: { kind: "number", value: 10 + (15 * Math.sqrt(3)) / 2 }, hint: "exact or 3 s.f." }],
            markScheme: [
              "$\\mathrm{R}(\\uparrow)$: $20\\sin30^\\circ + P\\sin\\alpha = Q$",
              "$$Q = 10 + \\frac35\\times\\frac{25\\sqrt3}{2} = 10 + \\frac{15\\sqrt3}{2} = 22.99\\ldots \\approx 23.0\\text{ N (3 s.f.)}$$",
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Finding an unknown angle and tension",
        stem: [
          "A particle of mass $2$ kg is attached to one end of a light string. The other end of the string is fixed at a point $A$. The particle is held in equilibrium by a horizontal force of magnitude $15$ N, with the string inclined at an angle $\\theta$ to the vertical.",
        ],
        diagram: { src: "/units/statics/q2.png", alt: "A string from fixed point A down to a 2 kg particle, at angle theta to the vertical, with a horizontal force of 15 N on the particle.", width: 518, height: 345 },
        setup: [
          "Forces on the particle: weight $2g$ down, $15$ N to the right, tension $T$ along the string towards $A$.",
          "The string is at $\\theta$ to the vertical, so in the force triangle the vertical side is adjacent: $T\\cos\\theta$ up, $T\\sin\\theta$ to the left.",
          "$$\\mathrm{R}(\\rightarrow):\\ T\\sin\\theta = 15 \\qquad \\mathrm{R}(\\uparrow):\\ T\\cos\\theta = 2g = 19.6$$",
        ],
        parts: [
          {
            label: "a",
            prompt: "Find the size of the angle $\\theta$.",
            answers: [{ label: "$\\theta =$", spec: { kind: "number", value: (Math.atan(15 / (2 * G)) * 180) / Math.PI }, hint: "in degrees" }],
            markScheme: [
              "Divide: $\\dfrac{T\\sin\\theta}{T\\cos\\theta} = \\dfrac{15}{19.6}$, so $\\tan\\theta = \\dfrac{15}{19.6}$ and $\\theta = 37.4^\\circ$ (3 s.f.).",
            ],
          },
          {
            label: "b",
            prompt: "Find the tension in the string.",
            answers: [{ label: "$T =$", spec: { kind: "number", value: Math.sqrt(15 ** 2 + (2 * G) ** 2) }, hint: "in newtons" }],
            markScheme: [
              "Substitute back: $T = \\dfrac{15}{\\sin 37.42\\ldots^\\circ} = 24.68\\ldots \\approx 24.7$ N (or $25$ N to 2 s.f.).",
              "Check: $T\\cos\\theta = 24.68\\ldots \\times \\cos 37.42\\ldots^\\circ = 19.6$ ✓",
            ],
          },
          {
            label: "c",
            prompt: "State where you used the modelling assumption that the string is light.",
            answers: [],
            markScheme: [
              "The string is light, so the tension is the same all along it and the string's own weight is ignored: only $2g$, $15$ N and $T$ act on the particle.",
            ],
          },
        ],
      },
      {
        number: 3,
        title: "A range of values on a rough slope",
        stem: [
          "A particle of mass $3$ kg rests on a rough plane inclined at $\\alpha$ to the horizontal, where $\\tan\\alpha = \\tfrac{5}{12}$. The coefficient of friction between the particle and the plane is $0.25$. A force of magnitude $P$ N, acting up a line of greatest slope, holds the particle in equilibrium.",
        ],
        diagram: { src: "/units/statics/q3.png", alt: "A 3 kg particle on a slope inclined at alpha, with a force P N acting up the slope.", width: 665, height: 299 },
        setup: [
          "$\\tan\\alpha = \\tfrac{5}{12}$, so from the 5-12-13 triangle $\\sin\\alpha = \\tfrac{5}{13}$ and $\\cos\\alpha = \\tfrac{12}{13}$.",
          "Weight components: $3g\\sin\\alpha = \\tfrac{15g}{13}$ down the slope, $3g\\cos\\alpha = \\tfrac{36g}{13}$ into the slope.",
        ],
        parts: [
          {
            label: "a",
            prompt: "Find the normal reaction between the particle and the plane.",
            answers: [{ label: "$R =$", spec: { kind: "number", value: (36 * G) / 13 }, hint: "e.g. 36g/13 or 27.1" }],
            markScheme: [
              "$\\mathrm{R}(\\perp)$: $R = 3g\\cos\\alpha = \\dfrac{36g}{13} = 27.1$ N (3 s.f.). $P$ is along the slope, so it does not change $R$.",
              "Limiting friction: $F = \\mu R = 0.25 \\times \\dfrac{36g}{13} = \\dfrac{9g}{13}$.",
            ],
          },
          {
            label: "b",
            prompt: "Find the value of $P$ when the particle is on the point of moving **up** the plane.",
            answers: [{ label: "$P =$", spec: { kind: "number", value: (24 * G) / 13 } }],
            markScheme: [
              "On the point of moving up, so friction acts down the slope and $F = \\mu R$.",
              "$$\\mathrm{R}(\\parallel):\\ P = 3g\\sin\\alpha + F = \\frac{15g}{13} + \\frac{9g}{13} = \\frac{24g}{13} = 18.09\\ldots \\approx 18.1\\text{ N}$$",
            ],
          },
          {
            label: "c",
            prompt: "Find the value of $P$ when the particle is on the point of slipping **down** the plane.",
            answers: [{ label: "$P =$", spec: { kind: "number", value: (6 * G) / 13 } }],
            markScheme: [
              "On the point of slipping down, so friction acts up the slope and $F = \\mu R$.",
              "$$\\mathrm{R}(\\parallel):\\ P + F = 3g\\sin\\alpha \\;\\Longrightarrow\\; P = \\frac{15g}{13} - \\frac{9g}{13} = \\frac{6g}{13} = 4.52\\text{ N (3 s.f.)}$$",
            ],
          },
          {
            label: "d",
            prompt: "Hence write down the range of values of $P$ for which the particle stays in equilibrium.",
            answers: [
              { label: "smallest $P$", spec: { kind: "number", value: (6 * G) / 13 } },
              { label: "largest $P$", spec: { kind: "number", value: (24 * G) / 13 } },
            ],
            markScheme: ["$4.52 \\le P \\le 18.1$ (exactly $\\tfrac{6g}{13} \\le P \\le \\tfrac{24g}{13}$)."],
          },
          {
            label: "e",
            prompt: "The force $P$ is removed. Will the particle stay at rest? Give a reason.",
            answers: [{ spec: { kind: "choice", options: ["Yes", "No"], correct: "No" } }],
            markScheme: [
              "No. Without $P$, $\\tan\\alpha = \\tfrac{5}{12} = 0.417 > 0.25 = \\mu$. The pull down the slope, $\\tfrac{15g}{13}$, is bigger than the most friction can give, $\\tfrac{9g}{13}$, so the particle slides down.",
              "That is also why the smallest $P$ in (c) is not zero.",
            ],
          },
        ],
      },
      {
        number: 4,
        title: "A pulley with one particle on a rough slope",
        stem: [
          "A particle $A$ of mass $2$ kg lies on a rough plane inclined at $\\alpha$ to the horizontal, where $\\tan\\alpha = \\tfrac34$. The coefficient of friction between $A$ and the plane is $0.5$.",
          "$A$ is attached to a light inextensible string which passes over a small smooth pulley at the top of the plane. The other end of the string is attached to a particle $B$ of mass $m$ kg, which hangs freely. The string from $A$ to the pulley is parallel to a line of greatest slope. The system is in equilibrium.",
        ],
        diagram: { src: "/units/statics/q4.png", alt: "Particle A on a slope inclined at alpha, joined by a string over a pulley at the top to particle B hanging freely.", width: 659, height: 459 },
        setup: [
          "$\\tan\\alpha = \\tfrac34$, so $\\sin\\alpha = \\tfrac35$ and $\\cos\\alpha = \\tfrac45$. One equation for each particle.",
          "Particle $B$ (at rest, hanging): $\\mathrm{R}(\\uparrow)$: $T = mg$",
          "Particle $A$: $\\mathrm{R}(\\perp)$: $R = 2g\\cos\\alpha = 1.6g$, so $\\mu R = 0.5 \\times 1.6g = 0.8g$. The weight component down the slope is $2g\\sin\\alpha = 1.2g$.",
        ],
        parts: [
          {
            label: "a",
            prompt: "Given that $A$ is on the point of moving **up** the plane, find $m$.",
            answers: [{ label: "$m =$", spec: { kind: "number", value: 2 } }],
            markScheme: [
              "$A$ is about to move up, so friction on $A$ acts down the slope and $F = \\mu R = 0.8g$.",
              "$$\\mathrm{R}(\\parallel):\\ T = 1.2g + 0.8g = 2g \\quad\\text{and } T = mg, \\text{ so } m = 2$$",
            ],
          },
          {
            label: "b",
            prompt: "Find the smallest value of $m$ for which the system can stay in equilibrium.",
            answers: [{ label: "$m =$", spec: { kind: "number", value: 0.4 } }],
            markScheme: [
              "The smallest $m$ is when $A$ is about to slip down: friction acts up the slope, $F = 0.8g$.",
              "$$\\mathrm{R}(\\parallel):\\ T + 0.8g = 1.2g \\;\\Longrightarrow\\; T = 0.4g, \\quad\\text{so } m = 0.4$$",
            ],
          },
          {
            label: "c",
            prompt: "Given instead that $m = 1$, find the size and direction of the friction on $A$, and show that the friction is not limiting.",
            answers: [
              { label: "$F =$", spec: { kind: "number", value: 0.2 * G }, hint: "in newtons" },
              { label: "direction", spec: { kind: "choice", options: ["Up the slope", "Down the slope"], correct: "Up the slope" } },
            ],
            markScheme: [
              "$m = 1$, so $T = g$. Imagine no friction: up the slope $g$, down the slope $1.2g$, so $A$ would move down. Friction acts up the slope.",
              "$$\\mathrm{R}(\\parallel):\\ T + F = 1.2g \\;\\Longrightarrow\\; F = 1.2g - g = 0.2g = 1.96\\text{ N up the slope}$$",
              "Friction meter: $F = 0.2g < \\mu R = 0.8g$, so the friction is not limiting. ✓",
            ],
          },
          {
            label: "d",
            prompt: "State where you used the assumption that the pulley is smooth.",
            answers: [],
            markScheme: ["The pulley is smooth, so the tension is the same on both sides of it: $T$ in $A$'s equation equals $T$ in $B$'s."],
          },
        ],
      },
      {
        number: 5,
        title: "Spot the twists",
        challenge: true,
        stem: [
          "A particle of mass $m$ kg rests on a rough plane inclined at $\\alpha$ to the horizontal, where $\\tan\\alpha = \\tfrac34$. The coefficient of friction between the particle and the plane is $\\mu$.",
          "A **horizontal** force of magnitude $X$ N acts on the particle, in the vertical plane containing a line of greatest slope, pushing it towards the plane. The particle is on the point of moving **up** the plane.",
        ],
        diagram: { src: "/units/statics/q5.png", alt: "A particle of mass m on a slope inclined at alpha, pushed by a horizontal force X N towards the plane.", width: 549, height: 418 },
        setup: [
          "The twists: (1) $X$ is horizontal, so it has to be resolved too. (2) $X$ pushes into the plane, so $R \\ne mg\\cos\\alpha$. (3) No numbers: keep $m$, $g$ and $\\mu$. (4) In (d), $R$ changes and friction flips direction.",
          "$\\tan\\alpha = \\tfrac34$, so $\\sin\\alpha = \\tfrac35$, $\\cos\\alpha = \\tfrac45$. $X$ has components $\\tfrac45X$ up the slope and $\\tfrac35X$ into the slope. The weight has components $\\tfrac35mg$ down the slope and $\\tfrac45mg$ into the slope.",
        ],
        parts: [
          {
            label: "a",
            prompt: "Show that $X = \\dfrac{mg(3+4\\mu)}{4-3\\mu}$.",
            answers: [],
            markScheme: [
              "$\\mathrm{R}(\\perp)$: $R = \\tfrac45mg + \\tfrac35X$. On the point of moving up, friction acts down the slope and $F = \\mu R$.",
              "$$\\mathrm{R}(\\parallel):\\ \\tfrac45X = \\tfrac35mg + \\mu\\left(\\tfrac45mg + \\tfrac35X\\right)$$",
              "Multiply by 5: $4X = 3mg + 4\\mu mg + 3\\mu X$. Collect the $X$ terms: $X(4 - 3\\mu) = mg(3 + 4\\mu)$.",
              "$$X = \\frac{mg(3+4\\mu)}{4-3\\mu} \\quad\\text{as required}$$",
            ],
          },
          {
            label: "b",
            prompt: "Explain what this result tells you when $\\mu \\ge \\tfrac43$.",
            answers: [],
            markScheme: [
              "If $\\mu \\ge \\tfrac43$, the denominator $4 - 3\\mu$ is zero or negative, so there is no positive value of $X$. No horizontal push, however big, can move the particle up the plane: pushing harder also pushes it into the plane, which increases $R$ and so the friction.",
            ],
          },
          {
            label: "c",
            prompt: "Given that $X = 2mg$, find the value of $\\mu$.",
            answers: [{ label: "$\\mu =$", spec: { kind: "number", value: 0.5 } }],
            markScheme: [
              "$2mg = \\dfrac{mg(3+4\\mu)}{4-3\\mu}$. Divide by $mg$: $2(4 - 3\\mu) = 3 + 4\\mu$, so $8 - 6\\mu = 3 + 4\\mu$, $10\\mu = 5$, $\\mu = \\tfrac12$.",
            ],
          },
          {
            label: "d",
            prompt: "With this value of $\\mu$, the force $X$ is now reduced until the particle is on the point of slipping **down** the plane. Find the new value of $X$ in terms of $m$ and $g$.",
            answers: [{ label: "$X =$", spec: { kind: "expression", vars: ["m", "g"], fn: (v) => (2 * v.m * v.g) / 11 }, hint: "in terms of m and g, e.g. 3mg/7" }],
            markScheme: [
              "Now on the point of slipping down, so friction acts up the slope, $F = \\tfrac12R$, and $R = \\tfrac45mg + \\tfrac35X$ for the new $X$.",
              "$$\\mathrm{R}(\\parallel):\\ \\tfrac45X + \\tfrac12\\left(\\tfrac45mg + \\tfrac35X\\right) = \\tfrac35mg$$",
              "Multiply by 10: $8X + 4mg + 3X = 6mg \\;\\Longrightarrow\\; 11X = 2mg \\;\\Longrightarrow\\; X = \\dfrac{2mg}{11}$",
              "Check: with $X = 0$, $\\tan\\alpha = 0.75 > 0.5 = \\mu$, so the particle would slide down. That is why some push is still needed.",
            ],
          },
        ],
      },
    ],
  },
];
