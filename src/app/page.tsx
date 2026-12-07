import { HeroScene } from "@/components/HeroScene";
import { TimelineExplorer } from "@/components/TimelineExplorer";
import { listEvents } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const events = listEvents();

  return (
    <main>
      <section className="hero">
        <HeroScene />

        <div className="hero-inner">
          <p
            className="hero-brand hero-anim-brand"
            style={{ animationDelay: "60ms" }}
          >
            Enfarm
          </p>
          <h1
            className="hero-title hero-anim-title"
            style={{ animationDelay: "160ms" }}
          >
            Khoảnh khắc công ty, cùng nhau nhìn lại.
          </h1>
          <p
            className="hero-lead hero-anim-lead"
            style={{ animationDelay: "280ms" }}
          >
            Công tác, workshop, team trip — lướt timeline để xem hành trình của
            cả team.
          </p>
        </div>

        <a href="#timeline" className="scroll-cue" aria-label="Xuống timeline">
          <span />
        </a>
      </section>

      <section className="section" id="timeline">
        <TimelineExplorer events={events} />
      </section>
    </main>
  );
}
