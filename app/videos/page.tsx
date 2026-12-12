import type { Metadata } from "next";

import SiteShell from "../site/SiteShell";
import { ContactPanel } from "../site/parts";
import { videoTopics, YOUTUBE_CHANNEL_URL, type Video } from "../site/data";

export const metadata: Metadata = {
  title: "Free Maths Videos",
  description: "Free narrated maths videos by topic, from the basics to full exam questions.",
};

const order: Video["kind"][] = ["Basics", "Exam question", "Challenge"];
const groupLabel: Record<Video["kind"], string> = {
  Basics: "Start with the basics",
  "Exam question": "Exam questions",
  Challenge: "Challenge question",
};

export default function VideosPage() {
  return (
    <SiteShell>
      <section className="wrdm-page-hero wrdm-container" aria-labelledby="videos-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">Free Videos</p>
          <h1 id="videos-title">Learn It Step by Step</h1>
          <p className="wrdm-hero-description">Short, narrated walkthroughs grouped by topic. Start with the basics, then try the exam questions: pause the video, have a go, then check your answer.</p>
          {YOUTUBE_CHANNEL_URL && (
            <div className="wrdm-actions">
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="wrdm-button wrdm-secondary">Subscribe on YouTube</a>
            </div>
          )}
        </div>
      </section>

      <section className="wrdm-section wrdm-container" aria-label="Videos by topic">
        {videoTopics.map((topic) => (
          <div key={`${topic.course}-${topic.topic}`} className="wrdm-video-topic">
            <p className="wrdm-eyebrow">{topic.level} · {topic.course}</p>
            <h3>{topic.topic}</h3>
            {order.map((kind) => {
              const videos = topic.videos.filter((v) => v.kind === kind);
              if (videos.length === 0) return null;
              return (
                <div key={kind}>
                  <p className="wrdm-video-group-label">{groupLabel[kind]}</p>
                  <div className="wrdm-video-grid">
                    {videos.map((video) => (
                      <article key={video.title} className="wrdm-video">
                        <div className="wrdm-video-frame">
                          {video.youtubeId ? (
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                              title={video.title}
                              loading="lazy"
                              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          ) : (
                            <span>Coming soon</span>
                          )}
                        </div>
                        <p>{video.title}</p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <aside className="wrdm-follow-on">
          <h3>Want the full course?</h3>
          <p>Course students get extra videos, weekly worksheets and exam questions, and can add live lessons, drop-ins and marked papers. <a href="/courses" style={{ color: "var(--gold)", textDecoration: "underline" }}>See the courses</a>.</p>
        </aside>
      </section>

      <ContactPanel />
    </SiteShell>
  );
}
