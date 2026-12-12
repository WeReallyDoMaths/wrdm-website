import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SiteShell from "../../site/SiteShell";
import { block, courses, includes, ialBundle } from "../../site/data";
import { units } from "../../site/units";
import { ContactPanel, EarlyBirdNote, MaterialsGrid, PriceTags, PriceText, SessionsTable, YourWeek } from "../../site/parts";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  return { title: course.title, description: `${course.board}. ${course.description}` };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  const isIal = course.slug.startsWith("ial-");

  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="course-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">{course.level}</p>
          <h1 id="course-title">{course.title}</h1>
          <p className="wrdm-launch-date"><strong>{course.start} to {course.end}</strong><span>Exam: {course.exam}</span></p>
          <p className="wrdm-hero-description">{course.board}. {course.audience} {course.description}</p>
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-label="Course details">
        <div className="wrdm-two-col">
          <div className="wrdm-card">
            <p className="wrdm-eyebrow">Course Outline</p>
            <h2>{block.weeks} Weeks, One Focus Each Week</h2>
            <div className="wrdm-outline" style={{ marginTop: "1.2rem" }}>
              <ol>
                {course.outline.map(([title, description], index) => (
                  <li key={title}>
                    <span className="wrdm-week-label">Week {index + 1}</span>
                    <div><h4>{title}</h4><p>{description}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="wrdm-table-note">Each week: topic videos, an exam question walkthrough, exam tips, a worksheet and the past-paper booklet for that topic. Predicted papers come in the final weeks.</p>
          </div>

          <div className="wrdm-card">
            <p className="wrdm-eyebrow">Choose Your Option</p>
            <div className="wrdm-option">
              <h3>Self-study · <PriceText option={course.options[0]} /></h3>
              <p>{includes.filter((i) => i.selfStudy).map((i, n) => (n === 0 ? i.item : i.item.toLowerCase())).join(", ")}.</p>
              <a href="/enrol" className="wrdm-button wrdm-secondary">Enrol for self-study</a>
            </div>
            <div className="wrdm-option">
              <h3>Full course · <PriceText option={course.options[1]} /></h3>
              <p>Everything in self-study, plus {block.weeks} live group lessons with me of {course.lessonLength} (up to 8 students), {block.weeks} drop-ins of {course.dropInLength} and {course.markedPapers} exam papers marked with feedback.</p>
              <EarlyBirdNote />
              <a href="/enrol" className="wrdm-button wrdm-primary">Enrol for the full course</a>
            </div>
            {isIal && (
              <div className="wrdm-option">
                <h3>Both IAL units</h3>
                <p>{ialBundle.title}.</p>
                <PriceTags options={ialBundle.options} />
              </div>
            )}
          </div>
        </div>
      </section>

      <YourWeek />

      <section className="wrdm-section wrdm-container" aria-labelledby="materials-title">
        <div className="wrdm-intro-panel">
          <div className="wrdm-section-heading">
            <p className="wrdm-eyebrow">Included With Both Options</p>
            <h2 id="materials-title">Your Course Materials</h2>
            <p className="wrdm-section-description">Made for {course.board.split(" · ")[1] ?? course.title}, released week by week in your own Google Classroom, so you can watch and practise on any device.</p>
          </div>
          <MaterialsGrid />
        </div>
      </section>

      {units.some((u) => u.courseSlug === course.slug) && (
        <section className="wrdm-section wrdm-container" aria-labelledby="units-title">
          <aside className="wrdm-follow-on">
            <h3 id="units-title">Try a free unit package</h3>
            {units.filter((u) => u.courseSlug === course.slug).map((u) => (
              <p key={u.slug}><a href={`/units/${u.slug}`} className="wrdm-inline-link">{u.title}</a>: videos, key ideas and practice questions that mark your answers as you go.</p>
            ))}
          </aside>
        </section>
      )}

      <section className="wrdm-section wrdm-container" aria-labelledby="times-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Live Sessions on Google Meet</p>
          <h2 id="times-title">Weekly Times</h2>
          <p className="wrdm-section-description">{block.timeNote} {block.groupSize}.</p>
        </div>
        <SessionsTable course={course} />
      </section>

      <ContactPanel subject={`Question about ${course.title}`} />
    </SiteShell>
  );
}
