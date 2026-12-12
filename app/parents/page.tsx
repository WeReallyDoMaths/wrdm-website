import type { Metadata } from "next";

import SiteShell from "../site/SiteShell";
import { ContactPanel, TAGLINE } from "../site/parts";

export const metadata: Metadata = {
  title: "For Parents",
  description: "How the courses work, and simple ways to help your child learn maths at home. You don't need to know the maths to help.",
};

const tips = [
  { title: "Help set a regular time", text: "20 to 30 minutes most days, somewhere quiet, with the phone in another room. Little and often beats a long session before the exam." },
  { title: "Ask them to explain one question", text: "Ask your child to teach you one question they have done. Explaining it out loud is powerful practice, and you don’t need to know the answer." },
  { title: "Praise effort, not just answers", text: "Notice the work: sticking with a hard question, correcting a mistake, finishing the worksheet. Maths ability grows with practice; nobody is simply “not a maths person”." },
  { title: "Check the feedback is used", text: "Make sure work has been scanned and submitted in Google Classroom, and that the comments on marked work have been read. Redoing the questions where marks were lost is where the improvement comes from." },
  { title: "Treat mistakes as normal", text: "Finding something hard is part of learning, not a sign of failure. Encourage your child to find out why an answer was wrong, rather than moving on." },
  { title: "Tell me if they are stuck or stressed", text: "That is what the drop-ins are for. Email me and I will help your child get back on track." },
];

export default function ParentsPage() {
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="parents-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">For Parents</p>
          <h1 id="parents-title">You Don’t Need to Know the Maths to Help</h1>
          <p className="wrdm-hero-description">Maths is learned by doing. My courses are built around one simple routine: <strong>{TAGLINE}</strong> Students watch a short video, try questions themselves, then find out quickly what went wrong and why. Your support at home makes that routine happen.</p>
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-labelledby="tips-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">At Home</p>
          <h2 id="tips-title">Six Simple Ways to Help</h2>
        </div>
        <div className="wrdm-parent-tips">
          {tips.map((tip) => (
            <article key={tip.title}>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-labelledby="course-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">The Courses</p>
          <h2 id="course-title">What Your Child Gets</h2>
        </div>
        <aside className="wrdm-follow-on">
          <h3>Every week</h3>
          <p>Everything is in their own Google Classroom: short videos made for their exam, worksheets, interactive questions that mark answers straight away, and past-paper questions with worked solutions. On the full course, a live lesson with me in a group of up to 8, a weekly drop-in, and exam papers they scan and submit in Google Classroom, marked with written feedback. <a href="/courses" className="wrdm-inline-link">See the courses</a>.</p>
        </aside>
        <aside className="wrdm-follow-on">
          <h3>Safe and simple</h3>
          <p>All live sessions are on Google Meet, in UAE time with the UK time beside it. Sessions are not recorded, and students may keep their camera off. Details are in the <a href="/privacy-policy" className="wrdm-inline-link">privacy policy</a> and <a href="/terms-and-conditions" className="wrdm-inline-link">terms</a>.</p>
        </aside>
      </section>

      <ContactPanel subject="Question from a parent" />
    </SiteShell>
  );
}
