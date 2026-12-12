import type { Video } from "./data";

const order: Video["kind"][] = ["Basics", "Exam question", "Challenge"];
const groupLabel: Record<Video["kind"], string> = {
  Basics: "Start with the basics",
  "Exam question": "Exam questions",
  Challenge: "Challenge question",
};

// Videos grouped as basics, then exam questions, then challenge. Videos without a YouTube ID show "Coming soon".
export default function VideoGroups({ videos }: { videos: Video[] }) {
  return (
    <>
      {order.map((kind) => {
        const group = videos.filter((v) => v.kind === kind);
        if (group.length === 0) return null;
        return (
          <div key={kind}>
            <p className="wrdm-video-group-label">{groupLabel[kind]}</p>
            <div className="wrdm-video-grid">
              {group.map((video) => (
                <article key={video.title} className="wrdm-video">
                  <div className="wrdm-video-frame">
                    {video.youtubeId ? (
                      <iframe src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`} title={video.title} loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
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
    </>
  );
}
