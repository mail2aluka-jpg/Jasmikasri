import manifestJson from "@/data/assets-manifest.json";
import type {
  AssetsManifest,
  BrandingAsset,
  PhotoAsset,
  VideoAsset,
} from "@/types/assets";

const manifest = manifestJson as AssetsManifest;

export function getAssetsManifest(): AssetsManifest {
  return manifest;
}

export function getBranding(): BrandingAsset {
  return manifest.branding;
}

export function getPhotos(): PhotoAsset[] {
  return manifest.photos;
}

export function getVideos(): VideoAsset[] {
  return manifest.videos;
}

export function getFeaturedWorks(): Array<PhotoAsset | VideoAsset> {
  return manifest.featuredWorks;
}

export function getPhotoCategories() {
  return manifest.photoCategories;
}

export function getVideoCategories() {
  return manifest.videoCategories;
}
