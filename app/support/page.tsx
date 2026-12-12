import type { Metadata } from "next";

import SiteShell from "../site/SiteShell";
import { ContactPanel } from "../site/parts";
import { block } from "../site/data";

export const metadata: Metadata = {
  title: "Support",
  description: "Weekly drop-ins, assignment marking with feedback, and small-group tuition on Google Meet.",
};

const support = [
  {
    id: "drop-ins",
    eyebrow: "Every week",
    title: "Weekly Drop-ins",
    points: [
      "A live session with me on Google Meet, every week of your course.",
      "Bring what you’re stuck on: a worksheet question, a past-paper question, or a topic that has not clicked yet. Being stuck is where learning happens.",
      "45 minutes for Year 11, 60 minutes for International A Level.",
    ],
  },
  {
    id: "marking",
    eyebrow: "Written feedback",
    title: "Assignment Marking",
    points: [
      "Do your worksheets and timed exam papers on paper, then scan them and submit them in Google Classroom.",
      "I mark them and return them in Google Classroom with written feedback within 5 working days: what went well, where marks were lost, and what to practise next.",
      "Every full course includes 3 marked exam papers.",
    ],
  },
  {
    id: "group-tuition",
    eyebrow: "Small groups",
    title: "Small-Group Tuition",
    points: [
      "A weekly live lesson with me on Google Meet, in a group of up to 8 students.",
      "Lessons last 45 minutes for KS3, 60 minutes for KS4 (GCSE and IGCSE) and 90 minutes for KS5 (A Level and International A Level).",
      "Small groups mean you can ask questions, get your working checked and hear how other students think.",
    ],
  },
];

export default function SupportPage() {
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="support-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">Support</p>
          <h1 id="support-title">Help Every Week, Not Just Videos</h1>
          <p className="wrdm-hero-description">The full course adds live support from me: weekly drop-ins, marking with feedback, and small-group lessons. All sessions run on Google Meet.</p>
          <nav className="wrdm-unit-steps" aria-label="On this page">
            {support.map((s, i) => <a key={s.id} href={`#${s.id}`}><span>{i + 1}</span>{s.title}</a>)}
          </nav>
        </div>
      </section>

      {support.map((s) => (
        <section key={s.id} id={s.id} className="wrdm-section wrdm-container" aria-labelledby={`${s.id}-title`}>
          <div className="wrdm-support-card">
            <p className="wrdm-eyebrow">{s.eyebrow}</p>
            <h2 id={`${s.id}-title`}>{s.title}</h2>
            <ul>
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </section>
      ))}

      <section className="wrdm-section wrdm-container" aria-label="When and how">
        <aside className="wrdm-follow-on">
          <h3>When are the sessions?</h3>
          <p>{block.timeNote} <a href="/courses#timetable" className="wrdm-inline-link">See the weekly timetable</a>.</p>
        </aside>
        <aside className="wrdm-follow-on">
          <h3>How do I get it?</h3>
          <p>Drop-ins, marking and group lessons come with the <a href="/#prices" className="wrdm-inline-link">full course</a>. Self-study students can upgrade while places remain, paying only the difference. <a href="/courses" className="wrdm-inline-link">See the courses</a>.</p>
        </aside>
      </section>

      <ContactPanel />
    </SiteShell>
  );
}
