import type { Metadata } from "next";
import { VideosGalleryClient } from "@/components/VideosGalleryClient";
import { getVideoCategories, getVideos } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Films & Videos",
  description:
    "Stories in motion. Emotions in every frame. Watch short films, advertisements, promotional videos, and cinematic reels by Jasmika Sri Entertainment.",
};

export default function VideosPage() {
  const videos = getVideos();
  const categories = getVideoCategories();

  return <VideosGalleryClient videos={videos} categories={categories} />;
}
