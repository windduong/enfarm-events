import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

const UPLOAD_ROOTS = [
  path.join(process.cwd(), "public", "uploads"),
  path.join(process.cwd(), "data", "uploads"),
];

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

type Params = { params: Promise<{ path: string[] }> };

function resolveUpload(parts: string[]): string | null {
  if (!parts.length || parts.some((part) => part.includes("\0") || part === ".." || part.includes("/"))) {
    return null;
  }

  for (const root of UPLOAD_ROOTS) {
    const absolute = path.resolve(root, ...parts);
    if (!absolute.startsWith(path.resolve(root) + path.sep) && absolute !== path.resolve(root)) {
      continue;
    }
    if (fs.existsSync(absolute) && fs.statSync(absolute).isFile()) {
      return absolute;
    }
  }

  return null;
}

export async function GET(_request: NextRequest, { params }: Params) {
  const { path: parts } = await params;
  const filePath = resolveUpload(parts);

  if (!filePath) {
    return new NextResponse("Not found", { status: 404 });
  }

  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = CONTENT_TYPES[ext] || "application/octet-stream";

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Length": String(buffer.length),
    },
  });
}
