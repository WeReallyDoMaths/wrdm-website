import type { Metadata } from "next";

import SiteShell from "../site/SiteShell";
import { block, courses, ialBundle } from "../site/data";
import { ContactPanel, CourseCards, PriceTags, SessionsTable } from "../site/parts";

export const metadata: Metadata = {
  title: "Courses",
  description: "Six-week revision courses for Year 11 Higher and International A Level Pure Mathematics 2, Pure Mathematics 4 and Mechanics 1, from 29 March 2027.",
};

export default function CoursesPage() {
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="courses-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">{block.name}</p>
          <h1 id="courses-title">Courses</h1>
          <p className="wrdm-hero-description">Each course runs for {block.weeks} weeks, and finishes the week before its exam. Most start {block.start}; Pure 4 starts later to match its June exam. {block.groupSize}.</p>
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-label="Course list">
        <CourseCards />
        <aside className="wrdm-follow-on" aria-labelledby="bundle-title">
          <h3 id="bundle-title">Sitting both IAL units?</h3>
          <p>{ialBundle.title}: one price for both courses.</p>
          <PriceTags options={ialBundle.options} />
        </aside>
      </section>

      <section id="timetable" className="wrdm-section wrdm-container" aria-labelledby="timetable-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Timetable</p>
          <h2 id="timetable-title">Weekly Lessons and Drop-ins</h2>
          <p className="wrdm-section-description">{block.timeNote}</p>
        </div>
        {courses.map((course) => (
          <div key={course.slug} className="wrdm-video-topic">
            <h3>{course.title}</h3>
            <div style={{ marginTop: "1rem" }}><SessionsTable course={course} /></div>
          </div>
        ))}
      </section>

      <ContactPanel />
    </SiteShell>
  );
}
