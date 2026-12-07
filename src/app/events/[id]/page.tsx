import { notFound } from "next/navigation";
import { EventDetailView } from "@/components/EventDetailView";
import { getEvent, getEventCover } from "@/lib/db";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const event = getEvent(id);

  if (!event) notFound();

  return <EventDetailView event={event} cover={getEventCover(event)} />;
}
