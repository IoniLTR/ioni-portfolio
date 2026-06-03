import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const revalidate = 86400; // 24 hours

const PUBLIC_DIR = path.join(process.cwd(), "public");
const MEDIA_ROOT = path.join(PUBLIC_DIR, "images");
const MEDIA_EXTENSIONS = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".mp4",
  ".png",
  ".svg",
  ".webm",
  ".webp",
]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm"]);
const MAX_CRITICAL_ASSETS = 120;
const CRITICAL_PREFIXES = [
  "/images/logos/",
  "/images/io-face.webp",
  "/images/alter-io-face.webp",
  "/images/biographie/ioni-cote.webp",
  "/images/biographie/alter-io-cote-rapproche.webp",
  "/images/biographie/alter-io-cote.webp",
  "/images/biographie/alter-io-cote-rapproche.webp",
];

const toPublicUrl = (absolutePath: string): string => {
  const relativePath = path.relative(PUBLIC_DIR, absolutePath).split(path.sep).join("/");
  return encodeURI(`/${relativePath}`);
};

const getExtension = (assetPath: string): string => path.extname(assetPath.split("?")[0]).toLowerCase();

const isCriticalAsset = (assetPath: string): boolean => {
  return CRITICAL_PREFIXES.some((prefix) => assetPath.startsWith(prefix));
};

const toCriticalAssets = (assets: string[]): string[] => {
  const filteredCriticalAssets = assets.filter(
    (assetPath) => isCriticalAsset(assetPath) && !VIDEO_EXTENSIONS.has(getExtension(assetPath)),
  );

  if (filteredCriticalAssets.length > 0) {
    return filteredCriticalAssets.slice(0, MAX_CRITICAL_ASSETS);
  }

  return assets
    .filter((assetPath) => !VIDEO_EXTENSIONS.has(getExtension(assetPath)))
    .slice(0, MAX_CRITICAL_ASSETS);
};

const walkMediaFiles = async (dir: string): Promise<string[]> => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const nextPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        return walkMediaFiles(nextPath);
      }
      if (!entry.isFile()) {
        return [];
      }
      const ext = path.extname(entry.name).toLowerCase();
      return MEDIA_EXTENSIONS.has(ext) ? [nextPath] : [];
    }),
  );

  return files.flat();
};

const getMediaAssets = async (): Promise<string[]> => {
  const mediaFiles = await walkMediaFiles(MEDIA_ROOT);
  return mediaFiles
    .map(toPublicUrl)
    .sort((a, b) => a.localeCompare(b, "fr"));
};

export async function GET(request: NextRequest) {
  try {
    const scope = request.nextUrl.searchParams.get("scope") === "all" ? "all" : "critical";
    const allAssets = await getMediaAssets();
    const assets = scope === "all" ? allAssets : toCriticalAssets(allAssets);

    return NextResponse.json(
      { assets },
      {
        headers: {
          "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
        },
      },
    );
  } catch (error) {
    console.error("Failed to build media manifest:", error);
    return NextResponse.json({ assets: [] }, { status: 200 });
  }
}
