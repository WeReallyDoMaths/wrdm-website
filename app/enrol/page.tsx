import type { Metadata } from "next";

import SiteShell from "../site/SiteShell";
import { block, courses, ialBundle, ENROL_FORM_URL, CONTACT_EMAIL, type Option } from "../site/data";
import { EarlyBirdNote, PriceText, onEarlyBird } from "../site/parts";

export const metadata: Metadata = {
  title: "Enrol",
  description: "Enrol in a six-week revision course: self-study or the full course with live lessons, drop-ins and marked papers.",
};

function PayButton({ option, label }: { option: Option; label: string }) {
  if (!option.paymentLink) return <span className="wrdm-cross">Payment link sent by email</span>;
  return (
    <a href={option.paymentLink} target="_blank" rel="noopener noreferrer" className="wrdm-button wrdm-secondary"
      aria-label={`Pay for ${label}, ${option.name}`}>Pay {onEarlyBird(option) ? option.earlyBird : option.price}</a>
  );
}

export default function EnrolPage() {
  const rows = [
    ...courses.map((c) => ({ title: c.title, options: c.options })),
    { title: ialBundle.title, options: ialBundle.options },
  ];
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="enrol-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">{block.name}</p>
          <h1 id="enrol-title">Enrol</h1>
          <p className="wrdm-hero-description">Courses start from {block.start} and each runs for six weeks, finishing before its exam. {block.groupSize}, and places are limited.</p>
          <ol className="wrdm-enrol-steps">
            <li><strong>Fill in the enrolment form below.</strong> A parent or guardian completes it for students under 18.</li>
            <li><strong>Pay for your course.</strong> Use the payment button below, or we will email you a payment link.</li>
            <li><strong>Join Google Classroom.</strong> We send your invitation with the course materials and Google Meet links before week 1.</li>
          </ol>
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-labelledby="prices-title">
        <div className="wrdm-section-heading">
          <h2 id="prices-title">Courses and Prices</h2>
        </div>
        <div className="wrdm-table-wrap">
          <table className="wrdm-table">
            <thead>
              <tr><th scope="col">Course</th><th scope="col">Self-study</th><th scope="col">Full course</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.title}>
                  <th scope="row">{row.title}</th>
                  {row.options.map((option) => (
                    <td key={option.name}>
                      <PriceText option={option} />
                      <div style={{ marginTop: ".5rem" }}><PayButton option={option} label={row.title} /></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <EarlyBirdNote />
        <p className="wrdm-table-note">Questions before you enrol? Email <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--gold)" }}>{CONTACT_EMAIL}</a>.</p>
      </section>

      <section className="wrdm-section wrdm-container" aria-labelledby="form-title">
        <div className="wrdm-register-panel">
          <p className="wrdm-eyebrow">Step 1</p>
          <h2 id="form-title">Enrolment Form</h2>
          <div className="wrdm-form-frame">
            <iframe src={`${ENROL_FORM_URL}&embedded=true`} title="We Really Do Maths enrolment form" />
          </div>
          <p className="wrdm-form-help">If the form does not load, <a href={ENROL_FORM_URL} target="_blank" rel="noopener noreferrer">open it in a new tab</a>.</p>
        </div>
      </section>
    </SiteShell>
  );
}
