import type { Metadata } from "next";
import { PhotosGalleryClient } from "@/components/PhotosGalleryClient";
import { getPhotoCategories, getPhotos } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Photography",
  description:
    "Every photograph captures a moment. Every moment tells a story. Explore cinematic, portrait, event, wedding, nature, and creative photography by Jasmika Sri Entertainment.",
};

export default function PhotosPage() {
  const photos = getPhotos();
  const categories = getPhotoCategories();

  return <PhotosGalleryClient photos={photos} categories={categories} />;
}
