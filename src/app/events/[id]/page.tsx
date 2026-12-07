import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent, getEventCover } from "@/lib/db";
import { formatEventDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const event = getEvent(id);

  if (!event) notFound();

  const cover = getEventCover(event);
  const gallery = event.images;

  return (
    <main>
      <section className="detail-hero">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" />
        ) : null}
        <div className="detail-hero-content">
          <Link href="/#timeline" className="ghost-btn">
            ← Về timeline
          </Link>
          <h1>{event.title}</h1>
        </div>
      </section>

      <section className="detail-body">
        <p className="detail-meta">
          {formatEventDate(event.event_date) || "Chưa có ngày"}
          {event.location ? ` · ${event.location}` : ""}
        </p>
        <p className="detail-description">
          {event.description || "Chưa có mô tả."}
        </p>

        {gallery.length > 0 && (
          <div className="gallery">
            {gallery.map((src, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt=""
                style={{ animationDelay: `${index * 80}ms` }}
                className="hero-anim"
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
