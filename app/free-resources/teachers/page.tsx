import type { Metadata } from "next";

import SiteShell from "../../site/SiteShell";
import { CONTACT_EMAIL, TEACHER_FEEDBACK_FORM_URL, teacherUnits } from "../../site/data";

export const metadata: Metadata = {
  title: "For Teachers",
  description: "Maths units planned backwards from one end-point question, shared free with PowerPoints, worksheets and planning notes.",
};

type Item = { title: string; course: string; files: [string, string][] };

function ResourceList({ id, title, description, items }: { id: string; title: string; description: string; items: Item[] }) {
  return (
    <section id={id} className="wrdm-section wrdm-container" aria-labelledby={`${id}-title`}>
      <div className="wrdm-section-heading">
        <p className="wrdm-eyebrow">For Teachers · Free to Use</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="wrdm-section-description">{description}</p>
      </div>
      {items.length === 0 ? (
        <p className="wrdm-coming-soon">The first shared unit is coming soon.</p>
      ) : (
        <div className="wrdm-sheet-list">
          {items.map((item) => (
            <article key={item.title} className="wrdm-sheet">
              <div>
                <p className="wrdm-eyebrow">{item.course}</p>
                <h3>{item.title}</h3>
              </div>
              <div className="wrdm-sheet-actions">
                {item.files.map(([label, href]) =>
                  href ? (
                    <a key={label} href={href} className="wrdm-button wrdm-secondary" download>{label}</a>
                  ) : (
                    <span key={label} className="wrdm-button wrdm-secondary" aria-disabled="true" style={{ opacity: 0.55 }}>{label}: coming soon</span>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default function TeachersPage() {
  const feedbackHref = TEACHER_FEEDBACK_FORM_URL || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Teacher feedback on a shared unit")}`;
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="teachers-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">Free Resources</p>
          <h1 id="teachers-title">For Teachers</h1>
          <div className="wrdm-prose">
            <p>I plan backwards. Every unit starts with one end-point question: what I want students to be able to do. I then choose the questions for each stage of practice deliberately, so the right ideas come up at the right time. Each question either brings back something needed later, changes one thing so students notice what matters, or draws out a common mistake so we can address it.</p>
            <p>From time to time, I will plan a unit and share it here for free. It will include the PowerPoints, the worksheets, and planning notes explaining why each question is there and why it comes where it does.</p>
            <p>I would welcome other teachers&apos; views. After using a unit, tell me where your students got stuck, which question you would change, or what you would add. The best ideas will shape the next version.</p>
          </div>
        </div>
      </section>

      <ResourceList
        id="powerpoints"
        title="PowerPoints"
        description="Lesson PowerPoints for each shared unit, with the planning notes explaining why each question is there."
        items={teacherUnits.map((u) => ({ title: u.title, course: u.course, files: [["PowerPoint", u.powerpoint], ["Planning notes", u.planningNotes]] }))}
      />
      <ResourceList
        id="worksheets"
        title="Worksheets"
        description="The worksheets that go with each shared unit, ready to print."
        items={teacherUnits.map((u) => ({ title: u.title, course: u.course, files: [["Worksheet", u.worksheet], ["Planning notes", u.planningNotes]] }))}
      />

      <section className="wrdm-section wrdm-container" aria-labelledby="feedback-title">
        <aside className="wrdm-follow-on">
          <h3 id="feedback-title">Used a unit? Tell me how it went.</h3>
          <p>Where did your students get stuck? Which question would you change, or what would you add? Your feedback comes to me only and is never published.</p>
          <p><a href={feedbackHref} className="wrdm-button wrdm-primary" target={TEACHER_FEEDBACK_FORM_URL ? "_blank" : undefined} rel="noopener noreferrer">Send feedback</a></p>
        </aside>
      </section>
    </SiteShell>
  );
}
