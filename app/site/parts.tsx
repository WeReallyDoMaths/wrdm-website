import { LessonTimes } from "./SiteShell";
import { block, courses, earlyBird, materials, results, CONTACT_EMAIL, type Course, type Option } from "./data";

// True when an option is currently on early-bird pricing.
export function onEarlyBird(option: Option) {
  return earlyBird.active && Boolean(option.earlyBird);
}

// A price in pounds and AED, showing the early-bird price with the normal price struck through.
export function PriceText({ option }: { option: Option }) {
  if (onEarlyBird(option)) {
    return (
      <>
        <strong>{option.earlyBird}</strong> <span className="wrdm-price-aed-inline">/ {option.earlyBirdAed}</span>{" "}
        <span className="wrdm-price-was">was <s>{option.price}</s></span>
      </>
    );
  }
  return <><strong>{option.price}</strong> <span className="wrdm-price-aed-inline">/ {option.priceAed}</span></>;
}

export function EarlyBirdNote() {
  if (!earlyBird.active) return null;
  return <p className="wrdm-early-bird">Early-bird prices on full courses when you enrol and pay by {earlyBird.deadline}.</p>;
}

export function PriceTags({ options }: { options: Option[] }) {
  return (
    <div className="wrdm-price-row">
      {options.map((option) => {
        const eb = onEarlyBird(option);
        return (
          <span key={option.name} className={`wrdm-price-tag${option.name === "Full course" ? " is-full" : ""}`}>
            <small>{option.name}{eb ? " · Early bird" : ""}</small>
            <strong>{eb ? option.earlyBird : option.price}</strong>
            <small className="wrdm-price-aed">{eb ? option.earlyBirdAed : option.priceAed}</small>
            {eb && <small className="wrdm-price-was">was <s>{option.price}</s></small>}
          </span>
        );
      })}
    </div>
  );
}

export function ResultsStrip() {
  return (
    <section id="results" className="wrdm-section wrdm-container" aria-labelledby="results-title">
      <div className="wrdm-section-heading">
        <p className="wrdm-eyebrow">Results</p>
        <h2 id="results-title">Taught by a Teacher With a Proven Record.</h2>
      </div>
      <div className="wrdm-results">
        {results.map((r) => (
          <article key={r.figure} className="wrdm-result">
            <p className="wrdm-result-figure">{r.figure}</p>
            <p className="wrdm-result-label">{r.label}</p>
            <p className="wrdm-result-source">{r.source}</p>
          </article>
        ))}
      </div>
      <p className="wrdm-table-note">Results are from my own classes and tutoring. Every student is different, and grades depend on the work put in, so no result can be guaranteed.</p>
    </section>
  );
}

export function CourseCards() {
  return (
    <div className="wrdm-course-grid wrdm-course-grid-3">
      {courses.map((course) => (
        <article className="wrdm-course" key={course.slug} aria-labelledby={course.slug}>
          <p className="wrdm-eyebrow">{course.level}</p>
          <h3 id={course.slug}>{course.title}</h3>
          <p className="wrdm-course-subtitle">{course.subtitle}</p>
          <p className="wrdm-course-board">{course.board}</p>
          <p className="wrdm-course-audience">{course.audience}</p>
          <p className="wrdm-course-description">{course.description}</p>
          <PriceTags options={course.options} />
          <div className="wrdm-course-bottom">
            <p className="wrdm-course-duration">
              {block.weeks} weeks from {course.start} · {course.lessonLength} group lesson each week<br />Exam: {course.exam}
            </p>
            <a href={`/courses/${course.slug}`} className="wrdm-button wrdm-primary"
              aria-label={`View the ${course.title} course`}>View Course</a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function IncludesTable({ includes, courses, bundle }: {
  includes: { item: string; selfStudy: boolean; full: boolean }[];
  courses: Course[];
  bundle: { title: string; options: Option[] };
}) {
  const mark = (yes: boolean) => yes
    ? <span className="wrdm-tick" aria-label="Included">✓</span>
    : <span className="wrdm-cross" aria-label="Not included">–</span>;
  const price = (options: Option[], name: Option["name"]) => {
    const o = options.find((x) => x.name === name);
    return o ? <PriceText option={o} /> : "";
  };
  return (
    <>
      <div className="wrdm-table-wrap">
        <table className="wrdm-table">
          <thead>
            <tr><th scope="col">What you get</th><th scope="col" className="is-center">Self-study</th><th scope="col" className="is-center">Full course</th></tr>
          </thead>
          <tbody>
            {includes.map((row) => (
              <tr key={row.item}><th scope="row">{row.item}</th><td className="is-center">{mark(row.selfStudy)}</td><td className="is-center">{mark(row.full)}</td></tr>
            ))}
            {courses.map((course) => (
              <tr key={course.slug}>
                <th scope="row"><a href={`/courses/${course.slug}`}>{course.title}</a></th>
                <td className="is-center">{price(course.options, "Self-study")}</td>
                <td className="is-center">{price(course.options, "Full course")}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">{bundle.title}</th>
              <td className="is-center">{price(bundle.options, "Self-study")}</td>
              <td className="is-center">{price(bundle.options, "Full course")}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <EarlyBirdNote />
      <p className="wrdm-table-note">Both options include all the course videos, exam walkthroughs, tips, worksheets, past-paper booklets and predicted papers. Full courses include six weekly live lessons with Seymour (groups of up to 8), six drop-ins and three marked exam papers (six when you take two IAL units). Prices are per student for the whole course.</p>
    </>
  );
}

export function SessionsTable({ course }: { course: Course }) {
  return (
    <div className="wrdm-table-wrap">
      <table className="wrdm-table">
        <thead>
          <tr><th scope="col">Session</th><th scope="col">Day</th><th scope="col">Time</th></tr>
        </thead>
        <tbody>
          {course.sessions.map((s) => (
            <tr key={`${s.day}-${s.uae}`}>
              <th scope="row">{s.label}</th>
              <td>{s.day}</td>
              <td><LessonTimes uae={s.uae} uk={s.uk} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MaterialsGrid() {
  return (
    <div className="wrdm-intro-grid wrdm-materials-grid">
      {materials.map((m) => (
        <article key={m.title}>
          <h3>{m.title}</h3>
          <p>{m.description}</p>
        </article>
      ))}
    </div>
  );
}

export function ContactPanel({ subject = "Course enquiry" }: { subject?: string }) {
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
  return (
    <section id="contact" className="wrdm-section wrdm-container" aria-labelledby="contact-title">
      <div className="wrdm-contact-panel">
        <div>
          <p className="wrdm-eyebrow">Contact</p>
          <h2 id="contact-title">Questions? Email Me.</h2>
          <p>Not sure which course or option is right, or want to check a time? Send me an email and I will reply personally, usually within one working day.</p>
        </div>
        <div className="wrdm-contact-actions">
          <a href={href} className="wrdm-button wrdm-primary">Email Seymour</a>
          <a href={href} className="wrdm-contact-email">{CONTACT_EMAIL}</a>
        </div>
      </div>
    </section>
  );
}
