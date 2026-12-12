import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SiteShell from "../../site/SiteShell";
import { MathInline, MathLine } from "../../site/MathText";
import UnitPractice from "../../site/UnitPractice";
import { ContactPanel } from "../../site/parts";
import { videoTopics } from "../../site/data";
import VideoGroups from "../../site/VideoGroups";
import { units } from "../../site/units";

export function generateStaticParams() {
  return units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const unit = units.find((u) => u.slug === slug);
  if (!unit) return {};
  return { title: `${unit.title} · ${unit.course}`, description: unit.intro };
}


export default async function UnitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const unit = units.find((u) => u.slug === slug);
  if (!unit) notFound();
  const topic = videoTopics.find((t) => t.topic === unit.videoTopic);

  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="unit-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">Unit Package · {unit.course}</p>
          <h1 id="unit-title">{unit.title}</h1>
          <p className="wrdm-hero-description">{unit.intro}</p>
          <nav className="wrdm-unit-steps" aria-label="In this unit">
            <a href="#videos"><span>1</span>Watch the videos</a>
            <a href="#key-ideas"><span>2</span>Read the key ideas</a>
            <a href="#practice"><span>3</span>Try the practice questions</a>
          </nav>
          <div className="wrdm-actions">
            <a href={unit.pdf} className="wrdm-button wrdm-secondary" download>Download the sheet (PDF)</a>
            <a href={`/courses/${unit.courseSlug}`} className="wrdm-button wrdm-secondary">About the full course</a>
          </div>
        </div>
      </section>

      {topic && (
        <section id="videos" className="wrdm-section wrdm-container" aria-labelledby="videos-title">
          <div className="wrdm-section-heading">
            <p className="wrdm-eyebrow">Step 1</p>
            <h2 id="videos-title">Watch the Videos</h2>
            <p className="wrdm-section-description">Start with the basics, then watch the exam questions. Pause at every “your turn” and have a go before I solve it. That is where the learning happens.</p>
            {topic.playlistUrl && (
              <p className="wrdm-section-description">
                <a href={topic.playlistUrl} target="_blank" rel="noopener noreferrer" className="wrdm-inline-link">Watch them all as a YouTube playlist</a>
              </p>
            )}
          </div>
          <VideoGroups videos={topic.videos} />
        </section>
      )}

      <section id="key-ideas" className="wrdm-section wrdm-container" aria-labelledby="ideas-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Step 2</p>
          <h2 id="ideas-title">The Key Ideas</h2>
          <p className="wrdm-section-description">Everything you need for this unit, on one page. The <a href={unit.pdf} className="wrdm-inline-link" download>PDF sheet</a> has the same ideas with diagrams. Click a card to reveal it.</p>
        </div>
        <div className="wrdm-ideas">
          {unit.keyIdeas.map((idea) => {
            const match = idea.title.match(/^(\d+)\.\s*(.*)$/);
            const number = match ? match[1] : "";
            const name = match ? match[2] : idea.title;
            return (
              <details key={idea.title} className="wrdm-idea">
                <summary>
                  {number && <span className="wrdm-idea-number">{number}</span>}
                  <span className="wrdm-idea-title"><MathInline text={name} /></span>
                  <span className="wrdm-idea-toggle" aria-hidden="true" />
                </summary>
                <div className="wrdm-idea-body">
                  {idea.lines.map((line, i) => <MathLine key={i} text={line} />)}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section id="practice" className="wrdm-section wrdm-container" aria-labelledby="practice-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Step 3</p>
          <h2 id="practice-title">Practice Questions</h2>
          <p className="wrdm-section-description">Draw every force on a diagram first, then the components as broken lines. Type your answer and press Check. You can give a decimal to 2 or 3 significant figures, or an exact form such as 25√3/2 or 24g/13. Once you have checked an answer, you can open the mark scheme.</p>
          <p className="wrdm-nudge"><strong>Have a go before you peek.</strong> The mark scheme is most useful after you have tried. Wrong answer? Good, now find out why.</p>
        </div>
        <UnitPractice slug={unit.slug} />
      </section>

      <ContactPanel subject={`Question about ${unit.title}`} />
    </SiteShell>
  );
}
