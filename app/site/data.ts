// All course, price, timetable and video details live here.
// Edit this file to change what the website shows. Every page reads from it.

// Links used across the site.
// TODO: replace ENROL_FORM_URL with the new enrolment Google Form once it is made.
export const ENROL_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe5rZYmA0RoxtyCp3eCZHrrQcv0udhS-MVfyAozyDhWDtEITA/viewform?hl=en";
export const CONTACT_EMAIL = "admin@wereallydomaths.info";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@wereallydomaths";

export const SITE_URL = "https://www.wereallydomaths.com";

// Early-bird offer on full courses. Set active to false to switch it off.
export const earlyBird = {
  active: true,
  deadline: "28 February 2027",
};

// Results shown on the home page. Keep these accurate and up to date.
export const results = [
  { figure: "96%", label: "of my most recent IGCSE class achieved Grade 9", source: "My full-time school teaching, IGCSE November 2025" },
  { figure: "9s and As", label: "the grades students I tutor usually achieve at GCSE, IGCSE and A Level", source: "My private tutoring" },
  { figure: "10+ years", label: "teaching mathematics in the UK and Dubai, with strong International A Level results across my year group", source: "Two master’s degrees in Mathematics" },
];

// The current block of courses.
export const block = {
  name: "Revision courses for May and June 2027 exams",
  start: "w/c 29 March 2027",
  end: "w/c 24 May 2027",
  weeks: 6,
  groupSize: "Live lessons with me in groups of up to 8 students",
  timeNote:
    "Times are UAE time (GST). UK times are British Summer Time, 3 hours behind the UAE. Weekday groups suit UAE students; UK students join on Saturday.",
};

export type Session = { day: string; uae: string; uk: string; label: string };

export type Option = {
  name: "Self-study" | "Full course";
  price: string;
  // Fixed AED price shown beside the pound price (set at about 4.9 AED to £1, December 2026).
  priceAed: string;
  // Early-bird price, if any (applies when paid by earlyBird.deadline).
  earlyBird?: string;
  earlyBirdAed?: string;
  // TODO: paste each Stripe Payment Link here when it is set up. Leave empty to show "We will email a payment link".
  paymentLink: string;
};

export type Course = {
  slug: string;
  level: string;
  title: string;
  subtitle: string;
  board: string;
  audience: string;
  description: string;
  exam: string;
  // Course dates. Most courses start w/c 29 March; later exams start later.
  start: string;
  end: string;
  lessonLength: string;
  dropInLength: string;
  markedPapers: number;
  sessions: Session[];
  outline: [string, string][];
  options: Option[];
};

export const courses: Course[] = [
  {
    slug: "year-11-higher-revision",
    level: "KS4 · Year 11",
    title: "Year 11 Higher Revision",
    subtitle: "Six weeks to the exam",
    board: "Pearson Edexcel International GCSE · 4MA1 Higher",
    audience: "For Year 11 students sitting the Higher tier this summer.",
    description:
      "Revise every major topic area, practise real exam questions each week and get marked papers back with clear next steps.",
    exam: "Paper 1H: Friday 14 May 2027 · Paper 2H: Thursday 27 May 2027",
    start: "w/c 29 March 2027",
    end: "w/c 3 May 2027",
    lessonLength: "60 minutes",
    dropInLength: "45 minutes",
    markedPapers: 3,
    sessions: [
      { day: "Tuesday", uae: "5:00–6:00 pm", uk: "2:00–3:00 pm", label: "Group lesson (UAE)" },
      { day: "Saturday", uae: "10:00–11:00 am", uk: "7:00–8:00 am", label: "Group lesson (UAE, second group)" },
      { day: "Saturday", uae: "11:15 am–12:15 pm", uk: "8:15–9:15 am", label: "Group lesson (UK)" },
      { day: "Tuesday", uae: "6:15–7:00 pm", uk: "3:15–4:00 pm", label: "Drop-in" },
    ],
    outline: [
      ["Number and proportion", "Indices, surds, bounds, percentages and direct and inverse proportion."],
      ["Algebra 1", "Quadratics, simultaneous equations and inequalities."],
      ["Algebra 2", "Functions, graphs, sequences and rearranging formulae."],
      ["Geometry and trigonometry", "Circle theorems, trigonometry in 2D and 3D, and vectors."],
      ["Statistics and probability", "Histograms, cumulative frequency and conditional probability."],
      ["Exam paper practice", "A full paper under timed conditions, then exam technique and common mistakes."],
    ],
    options: [
      { name: "Self-study", price: "£39", priceAed: "AED 195", paymentLink: "" },
      { name: "Full course", price: "£149", priceAed: "AED 730", earlyBird: "£129", earlyBirdAed: "AED 630", paymentLink: "" },
    ],
  },
  {
    slug: "ial-pure-mathematics-2",
    level: "KS5 · Years 12 and 13",
    title: "IAL Pure Mathematics 2",
    subtitle: "Revision for WMA12",
    board: "Pearson Edexcel International A Level · WMA12",
    audience: "For students sitting Pure Mathematics 2 in May 2027.",
    description:
      "Work through every P2 topic with modelled solutions, then build up to full exam papers with marking and feedback.",
    exam: "Tuesday 11 May 2027, afternoon",
    start: "w/c 29 March 2027",
    end: "w/c 3 May 2027",
    lessonLength: "90 minutes",
    dropInLength: "60 minutes",
    markedPapers: 3,
    sessions: [
      { day: "Wednesday", uae: "5:00–6:30 pm", uk: "2:00–3:30 pm", label: "Group lesson (UAE)" },
      { day: "Thursday", uae: "5:00–6:00 pm", uk: "2:00–3:00 pm", label: "Drop-in (all IAL units)" },
    ],
    outline: [
      ["Proof and algebra", "Proof, algebraic division, and the factor and remainder theorems."],
      ["Coordinate geometry of the circle", "Equations of circles, tangents, chords and intersections."],
      ["Binomial expansion and series", "Binomial expansion, arithmetic and geometric sequences and series."],
      ["Exponentials and logarithms", "Laws of logarithms and solving exponential equations."],
      ["Trigonometry", "Identities and solving trigonometric equations in a given interval."],
      ["Calculus and exam practice", "Differentiation, integration and the trapezium rule, then a full paper."],
    ],
    options: [
      { name: "Self-study", price: "£49", priceAed: "AED 245", paymentLink: "" },
      { name: "Full course", price: "£199", priceAed: "AED 975", earlyBird: "£169", earlyBirdAed: "AED 830", paymentLink: "" },
    ],
  },
  {
    slug: "ial-mechanics-1",
    level: "KS5 · Years 12 and 13",
    title: "IAL Mechanics 1",
    subtitle: "Revision for WME01",
    board: "Pearson Edexcel International A Level · WME01",
    audience: "For students sitting Mechanics 1 in May 2027.",
    description:
      "Draw clear force diagrams, resolve with confidence and form the right equations, with exam questions and feedback every week.",
    exam: "Thursday 13 May 2027, afternoon",
    start: "w/c 29 March 2027",
    end: "w/c 3 May 2027",
    lessonLength: "90 minutes",
    dropInLength: "60 minutes",
    markedPapers: 3,
    sessions: [
      { day: "Monday", uae: "5:00–6:30 pm", uk: "2:00–3:30 pm", label: "Group lesson (UAE)" },
      // TODO: confirm which IAL unit the Saturday UK group covers.
      { day: "Saturday", uae: "12:30–2:00 pm", uk: "9:30–11:00 am", label: "Group lesson (UK)" },
      { day: "Thursday", uae: "5:00–6:00 pm", uk: "2:00–3:00 pm", label: "Drop-in (all IAL units)" },
    ],
    outline: [
      ["Kinematics", "Constant acceleration formulae and velocity–time graphs."],
      ["Vectors in mechanics", "Position, velocity and resultant forces as vectors."],
      ["Statics of a particle", "Resolving forces, friction and particles on inclined planes."],
      ["Dynamics", "F = ma, connected particles and pulleys."],
      ["Momentum and moments", "Momentum, impulse and moments for rods in equilibrium."],
      ["Exam paper practice", "A full paper under timed conditions, then exam technique and common mistakes."],
    ],
    options: [
      { name: "Self-study", price: "£49", priceAed: "AED 245", paymentLink: "" },
      { name: "Full course", price: "£199", priceAed: "AED 975", earlyBird: "£169", earlyBirdAed: "AED 830", paymentLink: "" },
    ],
  },

  {
    slug: "ial-pure-mathematics-4",
    level: "KS5 · Year 13",
    title: "IAL Pure Mathematics 4",
    subtitle: "Revision for WMA14",
    board: "Pearson Edexcel International A Level · WMA14",
    audience: "For students sitting Pure Mathematics 4 in June 2027.",
    description:
      "Master the harder calculus and algebra of P4, with exam questions, tips and marked papers that build towards the June exam.",
    exam: "Monday 7 June 2027, afternoon",
    start: "w/c 19 April 2027",
    end: "w/c 24 May 2027",
    lessonLength: "90 minutes",
    dropInLength: "60 minutes",
    markedPapers: 3,
    sessions: [
      // TODO: confirm the Pure 4 group slot. Friday is suggested to keep the other weekdays as they are.
      { day: "Friday", uae: "5:00–6:30 pm", uk: "2:00–3:30 pm", label: "Group lesson (UAE)" },
      { day: "Thursday", uae: "5:00–6:00 pm", uk: "2:00–3:00 pm", label: "Drop-in (all IAL units)" },
    ],
    outline: [
      ["Proof and partial fractions", "Proof by contradiction and splitting expressions into partial fractions."],
      ["Binomial expansion", "Expanding for any rational power and knowing when the expansion is valid."],
      ["Parametric and implicit differentiation", "Parametric equations, implicit differentiation and rates of change."],
      ["Integration techniques", "Integration by substitution, by parts and using partial fractions."],
      ["Volumes and differential equations", "Volumes of revolution and forming and solving differential equations."],
      ["Vectors and exam practice", "Vector equations of lines in 3D, then a full paper under timed conditions."],
    ],
    options: [
      { name: "Self-study", price: "£49", priceAed: "AED 245", paymentLink: "" },
      { name: "Full course", price: "£199", priceAed: "AED 975", earlyBird: "£169", earlyBirdAed: "AED 830", paymentLink: "" },
    ],
  },
];

// Any two IAL units together.
export const ialBundle = {
  title: "Any two IAL units together",
  options: [
    { name: "Self-study", price: "£89", priceAed: "AED 435", paymentLink: "" },
    { name: "Full course", price: "£349", priceAed: "AED 1,699", earlyBird: "£299", earlyBirdAed: "AED 1,465", paymentLink: "" },
  ] as Option[],
};

// What each option includes. Used for the comparison table.
export const includes: { item: string; selfStudy: boolean; full: boolean }[] = [
  { item: "Tailored course videos teaching every topic, step by step", selfStudy: true, full: true },
  { item: "Exam question walkthroughs on video", selfStudy: true, full: true },
  { item: "Exam tips, tricks and common mistakes", selfStudy: true, full: true },
  { item: "Weekly worksheets with answers", selfStudy: true, full: true },
  { item: "Interactive online practice: type your answers, get instant right/wrong marking, then unlock the full mark scheme", selfStudy: true, full: true },
  { item: "Free past-paper question booklets by topic, with worked solutions", selfStudy: true, full: true },
  { item: "Predicted papers for your exam", selfStudy: true, full: true },
  { item: "Weekly live group lesson with me on Google Meet (up to 8 students)", selfStudy: false, full: true },
  { item: "Weekly live drop-in with me on Google Meet", selfStudy: false, full: true },
  { item: "Exam papers marked with written feedback", selfStudy: false, full: true },
];

// The course materials every student gets, shown on the home page and course pages.
export const materials: { title: string; description: string }[] = [
  {
    title: "Tailored course videos",
    description: "Every topic on the course taught step by step in short videos made for this course, starting with the basics and building to exam level.",
  },
  {
    title: "Exam question walkthroughs",
    description: "Real past-paper questions solved on video, showing exactly what to write to earn every method and accuracy mark.",
  },
  {
    title: "Exam tips and tricks",
    description: "How examiners award marks, the common mistakes that lose them, and quick checks that catch errors before you move on.",
  },
  {
    title: "Weekly worksheets",
    description: "Practice questions for each week's topic, from warm-up to challenge, with full answers so you can check as you go.",
  },
  {
    title: "Interactive online practice",
    description: "Type your answers on the website and find out instantly whether they are right or wrong. Once you have had a go, unlock the full mark scheme to see exactly where the marks come from.",
  },
  {
    title: "Free past-paper booklets by topic",
    description: "Free with every course: every past-paper question on each topic collected into one booklet, with fully worked solutions, so you can practise one topic at a time.",
  },
  {
    title: "Predicted papers",
    description: "Full practice papers written for the coming exam, so your final weeks are spent on exactly the kind of questions you are likely to meet.",
  },
];

// Free resources: one page per level at /free-resources/<slug>, each with videos and worksheets by topic.
export type FreeLevel = { slug: string; name: string; short: string; years: string; description: string };
export const freeLevels: FreeLevel[] = [
  { slug: "ks3", name: "Key Stage 3", short: "KS3", years: "Years 7 to 9", description: "Build strong foundations in number, algebra, geometry and data." },
  { slug: "gcse", name: "GCSE", short: "GCSE", years: "Years 10 and 11 (KS4)", description: "Topic videos and worksheets for GCSE Mathematics." },
  { slug: "igcse", name: "IGCSE", short: "IGCSE", years: "Years 10 and 11 (KS4)", description: "Topic videos and worksheets for Pearson Edexcel International GCSE Mathematics." },
  { slug: "a-level", name: "A Level", short: "A Level", years: "Years 12 and 13 (KS5)", description: "Topic videos and worksheets for A Level Mathematics." },
  { slug: "international-a-level", name: "International A Level", short: "IAL", years: "Years 12 and 13 (KS5)", description: "Topic videos and worksheets for Pearson Edexcel International A Level Mathematics." },
];

// Free worksheets, shown on the free resources page for their level.
// To add one: put the PDF in public/ and add a line here.
export type Worksheet = { levelSlug: string; course: string; topic: string; title: string; href: string; unitSlug?: string };
export const freeWorksheets: Worksheet[] = [
  {
    levelSlug: "international-a-level",
    course: "Mechanics 1 (WME01)",
    topic: "Statics of a particle",
    title: "Key ideas and 5 practice questions with mark scheme",
    href: "/units/statics/statics-key-ideas-and-practice.pdf",
    unitSlug: "statics-of-a-particle",
  },
];

// For Teachers page (/free-resources/teachers).
// TODO: replace with the link to a private feedback form (e.g. a Google Form only you can see).
// While it is empty, the feedback button opens an email to CONTACT_EMAIL instead.
export const TEACHER_FEEDBACK_FORM_URL = "";

// Units shared free for teachers. Add an entry when a unit is ready; leave a file empty to show "Coming soon".
export type TeacherUnit = { title: string; course: string; powerpoint: string; worksheet: string; planningNotes: string };
export const teacherUnits: TeacherUnit[] = [];

// Free videos on the public YouTube channel, shown on the free resources page for their level (levelSlug).
// To add a video: add a line with its YouTube ID (the part after "v=" in the link).
// Videos without an ID show as "Coming soon".
export type Video = { title: string; youtubeId: string; kind: "Basics" | "Exam question" | "Challenge" };
export type VideoTopic = { levelSlug: string; level: string; course: string; topic: string; unitSlug?: string; playlistUrl?: string; videos: Video[] };

export const videoTopics: VideoTopic[] = [
  {
    levelSlug: "international-a-level",
    level: "International A Level",
    course: "Mechanics 1 (WME01)",
    topic: "Statics of a particle",
    unitSlug: "statics-of-a-particle",
    playlistUrl: "https://www.youtube.com/playlist?list=PLNq1ohJzYw6s",
    videos: [
      { title: "Statics basics part 1: resolving forces with force triangles", youtubeId: "zsUDuyNuJCo", kind: "Basics" },
      { title: "Statics basics part 2: friction and limiting equilibrium", youtubeId: "Bs5u50MwDsI", kind: "Basics" },
      { title: "WME01 June 2017, Question 1", youtubeId: "14slTD9HKqY", kind: "Exam question" },
      { title: "WME01 January 2022, Question 1", youtubeId: "7Ql8SwhoGx4", kind: "Exam question" },
      { title: "WME01 June 2018, Question 7", youtubeId: "d8uh3eaJdZ4", kind: "Exam question" },
      { title: "WME01 October 2026, Question 7", youtubeId: "OdVdsDhUhr0", kind: "Exam question" },
      { title: "WME01 January 2025, Question 6", youtubeId: "qD6SQ2sthU4", kind: "Challenge" },
    ],
  },
];
