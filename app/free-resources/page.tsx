import type { Metadata } from "next";

import SiteShell from "../site/SiteShell";
import { ContactPanel } from "../site/parts";
import { freeLevels, freeWorksheets, videoTopics, YOUTUBE_CHANNEL_URL } from "../site/data";

export const metadata: Metadata = {
  title: "Free Resources",
  description: "Free maths videos and worksheets for KS3, GCSE, IGCSE, A Level and International A Level.",
};

export default function FreeResourcesPage() {
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="free-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">Free Resources</p>
          <h1 id="free-title">Free Videos and Worksheets</h1>
          <p className="wrdm-hero-description">Narrated videos and worksheets, organised by topic. Watch one, then try the worksheet straight away: maths is learned by doing. Choose your level to get started.</p>
          {YOUTUBE_CHANNEL_URL && (
            <div className="wrdm-actions">
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="wrdm-button wrdm-secondary">Subscribe on YouTube</a>
            </div>
          )}
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-label="Choose your level">
        <div className="wrdm-level-grid">
          {freeLevels.map((level) => {
            const videos = videoTopics.filter((t) => t.levelSlug === level.slug).reduce((n, t) => n + t.videos.filter((v) => v.youtubeId).length, 0);
            const sheets = freeWorksheets.filter((w) => w.levelSlug === level.slug).length;
            return (
              <a key={level.slug} href={`/free-resources/${level.slug}`} className="wrdm-level-card">
                <span className="wrdm-level-badge">{level.short}</span>
                <h2>{level.name}</h2>
                <p className="wrdm-level-years">{level.years}</p>
                <p>{level.description}</p>
                <p className="wrdm-level-count">
                  {videos + sheets > 0 ? `${videos} video${videos === 1 ? "" : "s"} · ${sheets} worksheet${sheets === 1 ? "" : "s"}` : "Coming soon"}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      <ContactPanel />
    </SiteShell>
  );
}
