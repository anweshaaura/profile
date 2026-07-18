import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type MediaSlot = "profile" | "projectMusic" | "projectPortfolio" | "introVideo";

const mediaDir = path.join(process.cwd(), "public", "media");

const slots: Record<
  MediaSlot,
  {
    baseName: string;
    kind: "image" | "video";
    maxSize: number;
    extensions: string[];
  }
> = {
  profile: {
    baseName: "profile",
    kind: "image",
    maxSize: 8 * 1024 * 1024,
    extensions: ["jpg", "jpeg", "png", "webp"]
  },
  projectMusic: {
    baseName: "project-music-poster",
    kind: "image",
    maxSize: 8 * 1024 * 1024,
    extensions: ["jpg", "jpeg", "png", "webp"]
  },
  projectPortfolio: {
    baseName: "project-portfolio",
    kind: "image",
    maxSize: 8 * 1024 * 1024,
    extensions: ["jpg", "jpeg", "png", "webp"]
  },
  introVideo: {
    baseName: "intro-video",
    kind: "video",
    maxSize: 80 * 1024 * 1024,
    extensions: ["mp4", "webm"]
  }
};

const mimeExtensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "video/webm": "webm"
};

function isMediaSlot(value: unknown): value is MediaSlot {
  return typeof value === "string" && value in slots;
}

function publicPath(baseName: string, extension: string) {
  return `/media/${baseName}.${extension}`;
}

async function getCurrentSources() {
  await mkdir(mediaDir, { recursive: true });
  const files = await readdir(mediaDir);

  return Object.fromEntries(
    Object.entries(slots).map(([slot, settings]) => {
      const file = files.find((name) =>
        settings.extensions.some((extension) => name === `${settings.baseName}.${extension}`)
      );

      return [
        slot,
        file ? `/media/${file}?v=${Date.now()}` : publicPath(settings.baseName, settings.extensions[0])
      ];
    })
  );
}

export async function GET() {
  return NextResponse.json(await getCurrentSources());
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const slot = formData.get("slot");
  const file = formData.get("file");

  if (!isMediaSlot(slot) || !(file instanceof File)) {
    return NextResponse.json({ error: "Choose a valid media file." }, { status: 400 });
  }

  const settings = slots[slot];
  const extension = mimeExtensions[file.type];

  if (!extension || !settings.extensions.includes(extension)) {
    return NextResponse.json(
      { error: settings.kind === "image" ? "Use JPG, PNG, or WEBP." : "Use MP4 or WEBM." },
      { status: 400 }
    );
  }

  if (file.size > settings.maxSize) {
    return NextResponse.json({ error: "File is too large." }, { status: 400 });
  }

  await mkdir(mediaDir, { recursive: true });
  await Promise.all(
    settings.extensions.map((oldExtension) =>
      rm(path.join(mediaDir, `${settings.baseName}.${oldExtension}`), { force: true })
    )
  );

  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(mediaDir, `${settings.baseName}.${extension}`), bytes);

  return NextResponse.json({
    slot,
    src: `${publicPath(settings.baseName, extension)}?v=${Date.now()}`
  });
}
