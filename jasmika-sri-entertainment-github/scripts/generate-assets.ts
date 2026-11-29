import { execFileSync, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";
import type {
  AssetMetadataOverride,
  AssetsManifest,
  PhotoAsset,
  VideoAsset,
} from "../src/types/assets";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "assets");
const THUMBNAILS_DIR = path.join(ASSETS_DIR, "thumbnails");
const BRANDING_DIR = path.join(ASSETS_DIR, "branding");
const PUBLIC_MEDIA_DIR = path.join(ROOT, "public", "media");
const GENERATED_THUMBS_DIR = path.join(PUBLIC_MEDIA_DIR, "generated-thumbnails");
const CONVERTED_IMAGES_DIR = path.join(PUBLIC_MEDIA_DIR, "converted");
const TRANSCODED_VIDEOS_DIR = path.join(PUBLIC_MEDIA_DIR, "transcoded");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets-manifest.json");
const CENTRAL_METADATA_PATH = path.join(ASSETS_DIR, "metadata.json");

const WEB_IMAGE_EXTS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".jfif",
  ".svg",
]);
const CONVERTIBLE_IMAGE_EXTS = new Set([".bmp", ".tif", ".tiff", ".heic", ".heif"]);
const ALL_IMAGE_EXTS = new Set([...WEB_IMAGE_EXTS, ...CONVERTIBLE_IMAGE_EXTS]);

const WEB_VIDEO_EXTS = new Set([".mp4", ".m4v", ".webm", ".ogv"]);
const TRANSCODE_VIDEO_EXTS = new Set([
  ".mov",
  ".mkv",
  ".avi",
  ".wmv",
  ".flv",
  ".3gp",
  ".mpeg",
  ".mpg",
]);
const ALL_VIDEO_EXTS = new Set([...WEB_VIDEO_EXTS, ...TRANSCODE_VIDEO_EXTS]);

const IGNORED_FILES = new Set([
  ".ds_store",
  "thumbs.db",
  "desktop.ini",
  "metadata.json",
  "readme.md",
]);

const VIDEO_CATEGORY_LABELS: Record<string, string> = {
  "short-films": "Short Films",
  advertisements: "Advertisements",
  promotional: "Promotional Videos",
  "promotional-videos": "Promotional Videos",
  cinematic: "Cinematic Videos",
  "cinematic-videos": "Cinematic Videos",
  "music-videos": "Music Videos",
  "travel-films": "Travel Films",
  other: "Other Projects",
  "other-projects": "Other Projects",
};

const PHOTO_CATEGORY_LABELS: Record<string, string> = {
  cinematic: "Cinematic",
  portraits: "Portraits",
  events: "Events",
  wedding: "Wedding",
  nature: "Nature",
  creative: "Creative",
};

function toPosix(p: string): string {
  return p.split(path.sep).join("/");
}

function toPublicMediaUrl(relFromPublicMedia: string): string {
  const encoded = toPosix(relFromPublicMedia)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `/media/${encoded}`;
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleFromFilename(filename: string): string {
  const stem = path.basename(filename, path.extname(filename));
  return stem
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function labelFromSlug(slug: string, kind: "photo" | "video"): string {
  const map = kind === "video" ? VIDEO_CATEGORY_LABELS : PHOTO_CATEGORY_LABELS;
  if (map[slug]) return map[slug];
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function isHiddenOrIgnored(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    name.startsWith(".") ||
    IGNORED_FILES.has(lower) ||
    lower.endsWith(".meta.json")
  );
}

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    if (isHiddenOrIgnored(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function syncFileToPublic(srcAbs: string, relFromAssets: string): string {
  const destAbs = path.join(PUBLIC_MEDIA_DIR, relFromAssets);
  fs.mkdirSync(path.dirname(destAbs), { recursive: true });

  const srcStat = fs.statSync(srcAbs);
  let shouldCopy = true;
  if (fs.existsSync(destAbs)) {
    const destStat = fs.statSync(destAbs);
    if (
      destStat.size === srcStat.size &&
      Math.floor(destStat.mtimeMs) === Math.floor(srcStat.mtimeMs)
    ) {
      shouldCopy = false;
    }
  }

  if (shouldCopy) {
    fs.copyFileSync(srcAbs, destAbs);
    fs.utimesSync(destAbs, srcStat.atime, srcStat.mtime);
  }

  return toPublicMediaUrl(relFromAssets);
}

function removeOrphanedPublicFiles(expectedRelPaths: Set<string>) {
  if (!fs.existsSync(PUBLIC_MEDIA_DIR)) return;
  const walkPublic = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkPublic(full);
        if (fs.readdirSync(full).length === 0) {
          fs.rmdirSync(full);
        }
      } else {
        const rel = toPosix(path.relative(PUBLIC_MEDIA_DIR, full));
        if (!expectedRelPaths.has(rel)) {
          fs.unlinkSync(full);
        }
      }
    }
  };
  walkPublic(PUBLIC_MEDIA_DIR);
}

function readCentralMetadata(): Record<string, AssetMetadataOverride> {
  if (!fs.existsSync(CENTRAL_METADATA_PATH)) return {};
  try {
    const raw = fs.readFileSync(CENTRAL_METADATA_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return parsed as Record<string, AssetMetadataOverride>;
    }
  } catch (err) {
    console.warn("Warning: failed to parse assets/metadata.json:", err);
  }
  return {};
}

function readSidecarMetadata(fileAbs: string): AssetMetadataOverride {
  const candidates = [
    `${fileAbs}.meta.json`,
    path.join(
      path.dirname(fileAbs),
      `${path.basename(fileAbs, path.extname(fileAbs))}.meta.json`
    ),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      try {
        return JSON.parse(fs.readFileSync(candidate, "utf-8")) as AssetMetadataOverride;
      } catch (err) {
        console.warn(`Warning: failed to parse ${candidate}:`, err);
      }
    }
  }
  return {};
}

async function inspectImage(
  imageAbs: string
): Promise<{ width: number; height: number; blurDataURL?: string }> {
  try {
    const ext = path.extname(imageAbs).toLowerCase();
    const image = sharp(imageAbs, { failOn: "none" });
    const meta = await image.metadata();
    const width = meta.width ?? 1600;
    const height = meta.height ?? 1000;
    if (ext === ".svg") {
      return { width, height };
    }
    const blurBuf = await image
      .resize(20, 20, { fit: "inside" })
      .webp({ quality: 55 })
      .toBuffer();
    const blurDataURL = `data:image/webp;base64,${blurBuf.toString("base64")}`;
    return { width, height, blurDataURL };
  } catch {
    return { width: 1600, height: 1000 };
  }
}

async function ensureWebImage(
  srcAbs: string,
  relFromAssets: string,
  mtimeMs: number,
  expectedPublicRelPaths: Set<string>
): Promise<{ publicUrl: string; inspectPath: string }> {
  const ext = path.extname(srcAbs).toLowerCase();
  if (!CONVERTIBLE_IMAGE_EXTS.has(ext)) {
    const publicUrl = syncFileToPublic(srcAbs, relFromAssets);
    expectedPublicRelPaths.add(toPosix(relFromAssets));
    return { publicUrl, inspectPath: srcAbs };
  }

  fs.mkdirSync(CONVERTED_IMAGES_DIR, { recursive: true });
  const hash = crypto
    .createHash("sha1")
    .update(`${relFromAssets}:${Math.floor(mtimeMs)}`)
    .digest("hex")
    .slice(0, 12);
  const stem = slugify(path.basename(srcAbs, ext)) || "image";
  const outName = `${stem}-${hash}.webp`;
  const outAbs = path.join(CONVERTED_IMAGES_DIR, outName);

  if (!fs.existsSync(outAbs)) {
    await sharp(srcAbs, { failOn: "none" })
      .webp({ quality: 92 })
      .toFile(outAbs);
  }

  const relPublic = toPosix(path.relative(PUBLIC_MEDIA_DIR, outAbs));
  expectedPublicRelPaths.add(relPublic);
  return { publicUrl: toPublicMediaUrl(relPublic), inspectPath: outAbs };
}

function getFfmpegBinary(): string | null {
  if (ffmpegPath && fs.existsSync(ffmpegPath)) {
    return ffmpegPath;
  }
  const probe = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  return probe.status === 0 ? "ffmpeg" : null;
}

function probeVideoDuration(ffmpegBin: string | null, videoAbs: string): string | undefined {
  if (!ffmpegBin) return undefined;
  try {
    const res = spawnSync(ffmpegBin, ["-i", videoAbs], { encoding: "utf-8" });
    const stderr = res.stderr || "";
    const match = stderr.match(/Duration:\s*(\d{2}):(\d{2}):(\d{2})/);
    if (!match) return undefined;
    const hours = Number(match[1]);
    const mins = Number(match[2]);
    const secs = Number(match[3]);
    if (hours > 0) {
      return `${hours}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  } catch {
    return undefined;
  }
}

function ensureWebVideo(
  ffmpegBin: string | null,
  srcAbs: string,
  relFromAssets: string,
  mtimeMs: number,
  size: number,
  expectedPublicRelPaths: Set<string>
): { publicUrl: string; mimeType: string; probePath: string } {
  const ext = path.extname(srcAbs).toLowerCase();

  if (WEB_VIDEO_EXTS.has(ext) || !ffmpegBin) {
    const publicUrl = syncFileToPublic(srcAbs, relFromAssets);
    expectedPublicRelPaths.add(toPosix(relFromAssets));
    return {
      publicUrl,
      mimeType: getMimeType(ext),
      probePath: srcAbs,
    };
  }

  // Transcode non-universal video formats (.mkv, .avi, .mov, .wmv, .flv, .3gp, etc.) to H.264 MP4
  fs.mkdirSync(TRANSCODED_VIDEOS_DIR, { recursive: true });
  const hash = crypto
    .createHash("sha1")
    .update(`${relFromAssets}:${Math.floor(mtimeMs)}:${size}`)
    .digest("hex")
    .slice(0, 12);
  const stem = slugify(path.basename(srcAbs, ext)) || "video";
  const outName = `${stem}-${hash}.mp4`;
  const outAbs = path.join(TRANSCODED_VIDEOS_DIR, outName);

  if (!fs.existsSync(outAbs)) {
    try {
      execFileSync(
        ffmpegBin,
        [
          "-y",
          "-i",
          srcAbs,
          "-c:v",
          "libx264",
          "-pix_fmt",
          "yuv420p",
          "-preset",
          "fast",
          "-crf",
          "22",
          "-c:a",
          "aac",
          "-b:a",
          "160k",
          "-movflags",
          "+faststart",
          outAbs,
        ],
        { stdio: "ignore" }
      );
    } catch {
      // Fallback: serve original file if transcoding fails
      const publicUrl = syncFileToPublic(srcAbs, relFromAssets);
      expectedPublicRelPaths.add(toPosix(relFromAssets));
      return {
        publicUrl,
        mimeType: getMimeType(ext),
        probePath: srcAbs,
      };
    }
  }

  const relPublic = toPosix(path.relative(PUBLIC_MEDIA_DIR, outAbs));
  expectedPublicRelPaths.add(relPublic);
  return {
    publicUrl: toPublicMediaUrl(relPublic),
    mimeType: "video/mp4",
    probePath: outAbs,
  };
}

function extractVideoThumbnail(
  ffmpegBin: string | null,
  videoAbs: string,
  relFromAssets: string,
  mtimeMs: number
): string | null {
  if (!ffmpegBin) return null;
  fs.mkdirSync(GENERATED_THUMBS_DIR, { recursive: true });
  const hash = crypto
    .createHash("sha1")
    .update(`${relFromAssets}:${Math.floor(mtimeMs)}`)
    .digest("hex")
    .slice(0, 12);
  const stem = slugify(path.basename(videoAbs, path.extname(videoAbs))) || "video";
  const thumbFile = `${stem}-${hash}.webp`;
  const thumbAbs = path.join(GENERATED_THUMBS_DIR, thumbFile);

  if (!fs.existsSync(thumbAbs)) {
    const timestamps = ["00:00:01.2", "00:00:00.1"];
    for (const ts of timestamps) {
      try {
        execFileSync(
          ffmpegBin,
          [
            "-y",
            "-ss",
            ts,
            "-i",
            videoAbs,
            "-frames:v",
            "1",
            "-vf",
            "scale=1280:-2",
            "-c:v",
            "libwebp",
            "-quality",
            "85",
            thumbAbs,
          ],
          { stdio: "ignore" }
        );
        if (fs.existsSync(thumbAbs)) break;
      } catch {
        // try fallback timestamp
      }
    }
  }

  return fs.existsSync(thumbAbs) ? thumbAbs : null;
}

function findMatchingPosterFile(
  videoAbs: string,
  overridePoster?: string
): string | null {
  if (overridePoster) {
    const candidates = [
      path.join(ASSETS_DIR, overridePoster),
      path.join(THUMBNAILS_DIR, overridePoster),
      path.join(path.dirname(videoAbs), overridePoster),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
    }
  }

  const stem = path.basename(videoAbs, path.extname(videoAbs));
  const dir = path.dirname(videoAbs);

  for (const ext of ALL_IMAGE_EXTS) {
    const inThumbs = path.join(THUMBNAILS_DIR, `${stem}${ext}`);
    if (fs.existsSync(inThumbs)) return inThumbs;
    const sibling = path.join(dir, `${stem}${ext}`);
    if (fs.existsSync(sibling)) return sibling;
  }

  return null;
}

function getMimeType(ext: string): string {
  switch (ext.toLowerCase()) {
    case ".mp4":
    case ".m4v":
      return "video/mp4";
    case ".webm":
      return "video/webm";
    case ".ogv":
      return "video/ogg";
    case ".mov":
      return "video/quicktime";
    default:
      return "video/mp4";
  }
}

function inferCategorySlug(
  relFromAssets: string,
  kind: "photo" | "video"
): string {
  const parts = toPosix(relFromAssets).split("/");
  // e.g. "photos/cinematic/shot.jpg" -> "cinematic"
  // e.g. "videos/short-films/film.mp4" -> "short-films"
  // e.g. "videos/film.mp4" -> "other"
  // e.g. "photos/img.jpg" -> "creative"
  // e.g. "custom-folder/film.mp4" -> "custom-folder"
  // e.g. "film.mp4" -> "other" / "creative"
  if (parts[0] === "photos" || parts[0] === "videos") {
    if (parts.length >= 3) {
      return slugify(parts[1]) || (kind === "video" ? "other" : "creative");
    }
    return kind === "video" ? "other" : "creative";
  }
  if (parts.length >= 2) {
    return slugify(parts[0]) || (kind === "video" ? "other" : "creative");
  }
  return kind === "video" ? "other" : "creative";
}

export async function generateManifest(): Promise<AssetsManifest> {
  const centralMeta = readCentralMetadata();
  const expectedPublicRelPaths = new Set<string>();
  const ffmpegBin = getFfmpegBinary();

  // 1. Discover branding logo
  let logoUrl: string | null = null;
  let logoWidth: number | undefined;
  let logoHeight: number | undefined;

  if (fs.existsSync(BRANDING_DIR)) {
    const brandingFiles = walkFiles(BRANDING_DIR).filter((f) =>
      ALL_IMAGE_EXTS.has(path.extname(f).toLowerCase())
    );
    const preferredLogo =
      brandingFiles.find((f) => path.basename(f).toLowerCase() === "logo.webp") ??
      brandingFiles.find((f) => path.basename(f).toLowerCase().startsWith("logo.")) ??
      brandingFiles[0];

    if (preferredLogo) {
      const rel = path.relative(ASSETS_DIR, preferredLogo);
      logoUrl = syncFileToPublic(preferredLogo, rel);
      expectedPublicRelPaths.add(toPosix(rel));
      const meta = await inspectImage(preferredLogo);
      logoWidth = meta.width;
      logoHeight = meta.height;
    }
  }

  // 2. Scan all media inside assets/ (except branding/ and thumbnails/)
  const allAssetFiles = walkFiles(ASSETS_DIR).filter((fileAbs) => {
    const rel = toPosix(path.relative(ASSETS_DIR, fileAbs));
    return !rel.startsWith("branding/") && !rel.startsWith("thumbnails/");
  });

  const videoFiles: string[] = [];
  const rawImageFiles: string[] = [];

  for (const fileAbs of allAssetFiles) {
    const ext = path.extname(fileAbs).toLowerCase();
    if (ALL_VIDEO_EXTS.has(ext)) {
      videoFiles.push(fileAbs);
    } else if (ALL_IMAGE_EXTS.has(ext)) {
      rawImageFiles.push(fileAbs);
    }
  }

  // Track sibling images matched as video posters so they aren't duplicated as photos
  const matchedPosterAbsSet = new Set<string>();

  // 3. Process videos
  const videos: VideoAsset[] = [];
  for (const fileAbs of videoFiles) {
    const relFromAssets = toPosix(path.relative(ASSETS_DIR, fileAbs));
    const override: AssetMetadataOverride = {
      ...(centralMeta[relFromAssets] ?? {}),
      ...readSidecarMetadata(fileAbs),
    };

    const folderCategory = inferCategorySlug(relFromAssets, "video");
    const categorySlug = override.category
      ? slugify(override.category)
      : folderCategory;
    const categoryLabel = override.category
      ? override.category.includes(" ")
        ? override.category
        : labelFromSlug(categorySlug, "video")
      : labelFromSlug(categorySlug, "video");

    const stat = fs.statSync(fileAbs);
    const { publicUrl, mimeType, probePath } = ensureWebVideo(
      ffmpegBin,
      fileAbs,
      relFromAssets,
      stat.mtimeMs,
      stat.size,
      expectedPublicRelPaths
    );

    let posterUrl: string | null = null;
    let posterWidth: number | undefined;
    let posterHeight: number | undefined;
    let posterBlurDataURL: string | undefined;

    const matchedPosterAbs = findMatchingPosterFile(fileAbs, override.poster);
    if (matchedPosterAbs) {
      matchedPosterAbsSet.add(path.resolve(matchedPosterAbs));
      const posterRel = toPosix(path.relative(ASSETS_DIR, matchedPosterAbs));
      const posterStat = fs.statSync(matchedPosterAbs);
      const webPoster = await ensureWebImage(
        matchedPosterAbs,
        posterRel,
        posterStat.mtimeMs,
        expectedPublicRelPaths
      );
      posterUrl = webPoster.publicUrl;
      const pMeta = await inspectImage(webPoster.inspectPath);
      posterWidth = pMeta.width;
      posterHeight = pMeta.height;
      posterBlurDataURL = pMeta.blurDataURL;
    } else {
      const extractedAbs = extractVideoThumbnail(
        ffmpegBin,
        probePath,
        relFromAssets,
        stat.mtimeMs
      );
      if (extractedAbs) {
        const posterRel = toPosix(path.relative(PUBLIC_MEDIA_DIR, extractedAbs));
        posterUrl = toPublicMediaUrl(posterRel);
        expectedPublicRelPaths.add(posterRel);
        const pMeta = await inspectImage(extractedAbs);
        posterWidth = pMeta.width;
        posterHeight = pMeta.height;
        posterBlurDataURL = pMeta.blurDataURL;
      }
    }

    const id = crypto.createHash("sha1").update(relFromAssets).digest("hex").slice(0, 12);
    const title = override.title?.trim() || titleFromFilename(fileAbs);
    const description =
      override.description?.trim() ||
      `${categoryLabel} production crafted by Jasmika Sri Entertainment.`;
    const duration = override.duration?.trim() || probeVideoDuration(ffmpegBin, probePath);

    videos.push({
      id: `video-${id}`,
      kind: "video",
      filename: path.basename(fileAbs),
      relativePath: relFromAssets,
      src: publicUrl,
      mimeType,
      title,
      description,
      categorySlug,
      categoryLabel,
      poster: posterUrl,
      posterWidth,
      posterHeight,
      posterBlurDataURL,
      duration,
      featured: Boolean(override.featured),
      modifiedAt: stat.mtime.toISOString(),
      mtimeMs: stat.mtimeMs,
    });
  }

  videos.sort((a, b) => b.mtimeMs - a.mtimeMs || a.relativePath.localeCompare(b.relativePath));

  // 4. Process photos (any image inside assets/ not used exclusively as a video sibling poster)
  const photos: PhotoAsset[] = [];
  for (const fileAbs of rawImageFiles) {
    if (matchedPosterAbsSet.has(path.resolve(fileAbs))) continue;

    const relFromAssets = toPosix(path.relative(ASSETS_DIR, fileAbs));
    const override: AssetMetadataOverride = {
      ...(centralMeta[relFromAssets] ?? {}),
      ...readSidecarMetadata(fileAbs),
    };

    const folderCategory = inferCategorySlug(relFromAssets, "photo");
    const categorySlug = override.category
      ? slugify(override.category)
      : folderCategory;
    const categoryLabel = override.category
      ? override.category.includes(" ")
        ? override.category
        : labelFromSlug(categorySlug, "photo")
      : labelFromSlug(categorySlug, "photo");

    const stat = fs.statSync(fileAbs);
    const webImg = await ensureWebImage(
      fileAbs,
      relFromAssets,
      stat.mtimeMs,
      expectedPublicRelPaths
    );

    const imgMeta = await inspectImage(webImg.inspectPath);
    const id = crypto.createHash("sha1").update(relFromAssets).digest("hex").slice(0, 12);
    const title = override.title?.trim() || titleFromFilename(fileAbs);
    const description =
      override.description?.trim() ||
      `${categoryLabel} study captured and curated by Jasmika Sri Entertainment.`;

    photos.push({
      id: `photo-${id}`,
      kind: "photo",
      filename: path.basename(fileAbs),
      relativePath: relFromAssets,
      src: webImg.publicUrl,
      title,
      description,
      categorySlug,
      categoryLabel,
      width: imgMeta.width,
      height: imgMeta.height,
      aspectRatio: Number((imgMeta.width / Math.max(1, imgMeta.height)).toFixed(4)),
      blurDataURL: imgMeta.blurDataURL,
      featured: Boolean(override.featured),
      modifiedAt: stat.mtime.toISOString(),
      mtimeMs: stat.mtimeMs,
    });
  }

  photos.sort((a, b) => b.mtimeMs - a.mtimeMs || a.relativePath.localeCompare(b.relativePath));

  // Sync any extra manual thumbnails in assets/thumbnails
  if (fs.existsSync(THUMBNAILS_DIR)) {
    for (const tAbs of walkFiles(THUMBNAILS_DIR)) {
      if (ALL_IMAGE_EXTS.has(path.extname(tAbs).toLowerCase())) {
        const rel = toPosix(path.relative(ASSETS_DIR, tAbs));
        syncFileToPublic(tAbs, rel);
        expectedPublicRelPaths.add(rel);
      }
    }
  }

  removeOrphanedPublicFiles(expectedPublicRelPaths);

  // Build category aggregations (only categories with > 0 assets)
  const photoCatMap = new Map<string, { slug: string; label: string; count: number }>();
  for (const p of photos) {
    const existing = photoCatMap.get(p.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      photoCatMap.set(p.categorySlug, {
        slug: p.categorySlug,
        label: p.categoryLabel,
        count: 1,
      });
    }
  }

  const videoCatMap = new Map<string, { slug: string; label: string; count: number }>();
  for (const v of videos) {
    const existing = videoCatMap.get(v.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      videoCatMap.set(v.categorySlug, {
        slug: v.categorySlug,
        label: v.categoryLabel,
        count: 1,
      });
    }
  }

  // Sort newest modified works first so newly added files appear immediately on Home too
  const allWorks: Array<PhotoAsset | VideoAsset> = [...videos, ...photos].sort(
    (a, b) =>
      b.mtimeMs - a.mtimeMs ||
      Number(b.featured) - Number(a.featured) ||
      a.relativePath.localeCompare(b.relativePath)
  );

  const manifest: AssetsManifest = {
    generatedAt: new Date().toISOString(),
    branding: {
      logo: logoUrl,
      logoWidth,
      logoHeight,
    },
    photos,
    videos,
    featuredWorks: allWorks.slice(0, 8),
    photoCategories: Array.from(photoCatMap.values()),
    videoCategories: Array.from(videoCatMap.values()),
  };

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf-8");

  console.log(
    `[assets] Manifest updated: ${photos.length} photos, ${videos.length} videos -> ${toPosix(
      path.relative(ROOT, MANIFEST_PATH)
    )}`
  );
  return manifest;
}

function getAssetsSignature(): string {
  const files = walkFiles(ASSETS_DIR);
  return files
    .map((f) => {
      try {
        const s = fs.statSync(f);
        return `${f}:${s.size}:${Math.floor(s.mtimeMs)}`;
      } catch {
        return f;
      }
    })
    .sort()
    .join("|");
}

async function run() {
  const watchMode = process.argv.includes("--watch");
  await generateManifest();

  if (watchMode) {
    if (!fs.existsSync(ASSETS_DIR)) {
      fs.mkdirSync(ASSETS_DIR, { recursive: true });
    }
    console.log(`[assets] Watching ${ASSETS_DIR} for media changes...`);
    let lastSignature = getAssetsSignature();
    let timer: NodeJS.Timeout | null = null;
    let running = false;

    const triggerRegen = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(async () => {
        if (running) return;
        running = true;
        try {
          const nextSig = getAssetsSignature();
          if (nextSig !== lastSignature) {
            await generateManifest();
            lastSignature = getAssetsSignature();
          }
        } catch (err) {
          console.error("[assets] Watch regen error:", err);
        } finally {
          running = false;
        }
      }, 350);
    };

    fs.watch(ASSETS_DIR, { recursive: true }, (_event, filename) => {
      if (filename && isHiddenOrIgnored(path.basename(filename))) return;
      triggerRegen();
    });

    // Polling fallback in case Explorer/copy locks delay fs.watch events
    setInterval(() => {
      const nextSig = getAssetsSignature();
      if (nextSig !== lastSignature) {
        triggerRegen();
      }
    }, 2000);
  }
}

run().catch((err) => {
  console.error("[assets] Failed to generate asset manifest:", err);
  process.exit(1);
});
