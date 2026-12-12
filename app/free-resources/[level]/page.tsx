import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SiteShell from "../../site/SiteShell";
import VideoGroups from "../../site/VideoGroups";
import { ContactPanel } from "../../site/parts";
import { courses, freeLevels, freeWorksheets, videoTopics, YOUTUBE_CHANNEL_URL } from "../../site/data";

export function generateStaticParams() {
  return freeLevels.map((l) => ({ level: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level: slug } = await params;
  const level = freeLevels.find((l) => l.slug === slug);
  if (!level) return {};
  return {
    title: `Free ${level.name} Maths Resources`,
    description: `Free ${level.name} maths videos and worksheets, organised by topic.`,
  };
}

// Which paid courses to suggest on each level's page.
const courseFilter: Record<string, (slug: string) => boolean> = {
  gcse: (s) => s.startsWith("year-11"),
  igcse: (s) => s.startsWith("year-11"),
  "international-a-level": (s) => s.startsWith("ial-"),
};

export default async function FreeLevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level: slug } = await params;
  const level = freeLevels.find((l) => l.slug === slug);
  if (!level) notFound();

  const topics = videoTopics.filter((t) => t.levelSlug === level.slug);
  const sheets = freeWorksheets.filter((w) => w.levelSlug === level.slug);
  const related = courses.filter((c) => courseFilter[level.slug]?.(c.slug));

  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="level-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">Free Resources · {level.years}</p>
          <h1 id="level-title">{level.name}</h1>
          <p className="wrdm-hero-description">{level.description}</p>
          <nav className="wrdm-unit-steps" aria-label="On this page">
            <a href="#videos"><span>1</span>Videos</a>
            <a href="#worksheets"><span>2</span>Worksheets</a>
          </nav>
        </div>
      </section>

      <section id="videos" className="wrdm-section wrdm-container" aria-labelledby="videos-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Videos</p>
          <h2 id="videos-title">Videos by Topic</h2>
          <p className="wrdm-section-description">Watch one, then try the worksheet straight away. Pause at every “your turn” and have a go before I solve it.</p>
        </div>
        {topics.length === 0 ? (
          <p className="wrdm-coming-soon">
            {level.name} videos are coming soon.{" "}
            {YOUTUBE_CHANNEL_URL && <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="wrdm-inline-link">Subscribe on YouTube</a>}
            {YOUTUBE_CHANNEL_URL && " to hear when they are out."}
          </p>
        ) : (
          topics.map((topic) => (
            <div key={`${topic.course}-${topic.topic}`} className="wrdm-video-topic">
              <p className="wrdm-eyebrow">{topic.course}</p>
              <h3>{topic.topic}</h3>
              <p className="wrdm-section-description">
                {topic.unitSlug && (
                  <><a href={`/units/${topic.unitSlug}`} className="wrdm-inline-link">Open the full unit package</a>: videos, key ideas and practice questions that mark your answers. </>
                )}
                {topic.playlistUrl && (
                  <a href={topic.playlistUrl} target="_blank" rel="noopener noreferrer" className="wrdm-inline-link">Watch as a YouTube playlist</a>
                )}
              </p>
              <VideoGroups videos={topic.videos} />
            </div>
          ))
        )}
      </section>

      <section id="worksheets" className="wrdm-section wrdm-container" aria-labelledby="worksheets-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Worksheets</p>
          <h2 id="worksheets-title">Worksheets by Topic</h2>
          <p className="wrdm-section-description">Free to download and print. Answers and mark schemes are included.</p>
        </div>
        {sheets.length === 0 ? (
          <p className="wrdm-coming-soon">{level.name} worksheets are coming soon.</p>
        ) : (
          <div className="wrdm-sheet-list">
            {sheets.map((sheet) => (
              <article key={sheet.href} className="wrdm-sheet">
                <div>
                  <p className="wrdm-eyebrow">{sheet.course}</p>
                  <h3>{sheet.topic}</h3>
                  <p>{sheet.title}</p>
                </div>
                <div className="wrdm-sheet-actions">
                  <a href={sheet.href} className="wrdm-button wrdm-secondary" download>Download PDF</a>
                  {sheet.unitSlug && <a href={`/units/${sheet.unitSlug}#practice`} className="wrdm-button wrdm-primary">Try it online</a>}
                </div>
              </article>
            ))}
          </div>
        )}
        {related.length > 0 && (
          <aside className="wrdm-follow-on">
            <h3>Want the full course?</h3>
            <p>
              Course students get tailored videos for every topic, weekly worksheets, predicted papers, and can add live lessons, drop-ins and marked papers:{" "}
              {related.map((c, i) => (
                <span key={c.slug}>{i > 0 && (i === related.length - 1 ? " and " : ", ")}<a href={`/courses/${c.slug}`} className="wrdm-inline-link">{c.title}</a></span>
              ))}.
            </p>
          </aside>
        )}
      </section>

      <ContactPanel />
    </SiteShell>
  );
}
