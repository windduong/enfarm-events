import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { EventInput, EventItem } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const DATA_UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const DB_PATH = path.join(DATA_DIR, "events.db");

function ensureDirs() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.mkdirSync(DATA_UPLOAD_DIR, { recursive: true });
}

function getDb() {
  ensureDirs();
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      location TEXT,
      event_date TEXT,
      thumbnail TEXT,
      images TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  const columns = db.prepare("PRAGMA table_info(events)").all() as Array<{
    name: string;
  }>;
  if (!columns.some((column) => column.name === "thumbnail")) {
    db.exec("ALTER TABLE events ADD COLUMN thumbnail TEXT");
  }

  return db;
}

function rowToEvent(row: Record<string, unknown>): EventItem {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description ?? ""),
    location: row.location ? String(row.location) : null,
    event_date: row.event_date ? String(row.event_date) : null,
    thumbnail: row.thumbnail ? String(row.thumbnail) : null,
    images: JSON.parse(String(row.images ?? "[]")) as string[],
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export function getEventCover(event: EventItem): string | null {
  return event.thumbnail || event.images[0] || null;
}

export function listEvents(): EventItem[] {
  const db = getDb();
  try {
    const rows = db
      .prepare(
        `SELECT * FROM events
         ORDER BY COALESCE(event_date, created_at) DESC, created_at DESC`,
      )
      .all() as Record<string, unknown>[];
    return rows.map(rowToEvent);
  } finally {
    db.close();
  }
}

export function getEvent(id: string): EventItem | null {
  const db = getDb();
  try {
    const row = db.prepare("SELECT * FROM events WHERE id = ?").get(id) as
      | Record<string, unknown>
      | undefined;
    return row ? rowToEvent(row) : null;
  } finally {
    db.close();
  }
}

export function createEvent(input: EventInput): EventItem {
  const db = getDb();
  try {
    const now = new Date().toISOString();
    const event: EventItem = {
      id: randomUUID(),
      title: input.title.trim(),
      description: input.description.trim(),
      location: input.location?.trim() || null,
      event_date: input.event_date?.trim() || null,
      thumbnail: input.thumbnail?.trim() || null,
      images: input.images ?? [],
      created_at: now,
      updated_at: now,
    };

    db.prepare(
      `INSERT INTO events (
         id, title, description, location, event_date, thumbnail, images, created_at, updated_at
       ) VALUES (
         @id, @title, @description, @location, @event_date, @thumbnail, @images, @created_at, @updated_at
       )`,
    ).run({
      ...event,
      images: JSON.stringify(event.images),
    });

    return event;
  } finally {
    db.close();
  }
}

function removeUpload(imagePath: string) {
  const relative = imagePath.replace(/^\/(?:api\/)?uploads\//, "");
  const candidates = [
    path.join(UPLOAD_DIR, relative),
    path.join(DATA_UPLOAD_DIR, relative),
  ];

  for (const filePath of candidates) {
    const allowed =
      filePath.startsWith(UPLOAD_DIR + path.sep) ||
      filePath.startsWith(DATA_UPLOAD_DIR + path.sep);
    if (allowed && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

export function deleteEvent(id: string): boolean {
  const db = getDb();
  try {
    const existing = getEventWithDb(db, id);
    if (!existing) return false;

    if (existing.thumbnail) removeUpload(existing.thumbnail);
    for (const image of existing.images) removeUpload(image);

    db.prepare("DELETE FROM events WHERE id = ?").run(id);
    return true;
  } finally {
    db.close();
  }
}

function getEventWithDb(db: Database.Database, id: string): EventItem | null {
  const row = db.prepare("SELECT * FROM events WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? rowToEvent(row) : null;
}

export async function saveUploadedImages(files: File[]): Promise<string[]> {
  ensureDirs();
  const paths: string[] = [];

  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    const ext = path.extname(file.name) || ".jpg";
    const filename = `${randomUUID()}${ext.toLowerCase()}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
    paths.push(`/uploads/${filename}`);
  }

  return paths;
}
