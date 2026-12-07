import { NextRequest, NextResponse } from "next/server";
import { createEvent, listEvents, saveUploadedImages } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const events = listEvents();
  return NextResponse.json({ data: events });
}

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();
    const eventDate = String(form.get("event_date") ?? "").trim();

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const thumbnailFile = form.get("thumbnail");
    const thumbnailFiles =
      thumbnailFile instanceof File && thumbnailFile.size > 0
        ? [thumbnailFile]
        : [];
    const thumbnailPaths = await saveUploadedImages(thumbnailFiles);

    const files = form
      .getAll("images")
      .filter((item): item is File => item instanceof File && item.size > 0);

    const images = await saveUploadedImages(files);
    const event = createEvent({
      title,
      description,
      location,
      event_date: eventDate,
      thumbnail: thumbnailPaths[0],
      images,
    });

    return NextResponse.json({ data: event }, { status: 201 });
  } catch (error) {
    console.error("Create event failed:", error);
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 },
    );
  }
}
