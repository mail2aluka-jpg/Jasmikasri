export type PhotoCategorySlug =
  | "cinematic"
  | "portraits"
  | "events"
  | "wedding"
  | "nature"
  | "creative"
  | string;

export type VideoCategorySlug =
  | "short-films"
  | "advertisements"
  | "promotional"
  | "cinematic"
  | "music-videos"
  | "travel-films"
  | "other"
  | string;

export interface PhotoAsset {
  id: string;
  kind: "photo";
  filename: string;
  relativePath: string;
  src: string;
  title: string;
  description: string;
  categorySlug: PhotoCategorySlug;
  categoryLabel: string;
  width: number;
  height: number;
  aspectRatio: number;
  blurDataURL?: string;
  featured: boolean;
  modifiedAt: string;
  mtimeMs: number;
}

export interface VideoAsset {
  id: string;
  kind: "video";
  filename: string;
  relativePath: string;
  src: string;
  mimeType: string;
  title: string;
  description: string;
  categorySlug: VideoCategorySlug;
  categoryLabel: string;
  poster: string | null;
  posterWidth?: number;
  posterHeight?: number;
  posterBlurDataURL?: string;
  duration?: string;
  featured: boolean;
  modifiedAt: string;
  mtimeMs: number;
}

export interface BrandingAsset {
  logo: string | null;
  logoWidth?: number;
  logoHeight?: number;
}

export interface AssetMetadataOverride {
  title?: string;
  description?: string;
  category?: string;
  poster?: string;
  duration?: string;
  featured?: boolean;
}

export interface AssetsManifest {
  generatedAt: string;
  branding: BrandingAsset;
  photos: PhotoAsset[];
  videos: VideoAsset[];
  featuredWorks: Array<PhotoAsset | VideoAsset>;
  photoCategories: Array<{ slug: string; label: string; count: number }>;
  videoCategories: Array<{ slug: string; label: string; count: number }>;
}
