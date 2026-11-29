# JASMIKA SRI ENTERTAINMENT — Creative Portfolio Website

> **"Turning Creative Visions Into Visual Experiences."**  
> *"Where imagination meets creativity, and every frame tells a story."*

A cinematic, 3D-enhanced, static portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **React Three Fiber / Three.js**, **Lenis**, and **Lucide React** — powered by an **automatic local asset discovery system**.

No database. No backend. No CMS. Simply drop photos and videos into `assets/` and they automatically appear on the website.

---

## Tech Stack

- **Next.js 16** (App Router, Turbopack, `next/image` optimization)
- **TypeScript**
- **Tailwind CSS v4**
- **Three.js / React Three Fiber / Drei** (Interactive 3D cinema film reel & ambient light particles)
- **GSAP + ScrollTrigger** (Horizontal scroll showcase & scroll choreography)
- **Framer Motion** (Page transitions, animated nav indicator, lightbox & modal transitions)
- **Lenis** (Smooth studio scrolling)
- **Sharp & FFmpeg Static** (Image dimension & blur placeholder extraction + automatic video poster frame generation)

---

## Project Structure

```text
├── assets/
│   ├── branding/
│   │   └── logo.webp             # Official studio logo (navbar, footer, loader)
│   ├── photos/
│   │   ├── cinematic/
│   │   ├── portraits/
│   │   ├── events/
│   │   ├── wedding/
│   │   ├── nature/
│   │   └── creative/
│   ├── videos/
│   │   ├── short-films/
│   │   ├── advertisements/
│   │   ├── promotional/
│   │   ├── cinematic/
│   │   ├── music-videos/
│   │   ├── travel-films/
│   │   └── other/
│   ├── thumbnails/               # Optional custom video poster images
│   └── metadata.json             # Optional custom titles, descriptions & featured flags
├── public/media/                 # Auto-synced static media served by Next.js
├── scripts/
│   ├── generate-assets.ts        # Recursive asset scanner & manifest generator
│   └── dev.mjs                   # Runs asset watcher + Next.js dev server together
└── src/
    ├── app/                      # Home (/), Photos (/photos), Videos (/videos), About (/about)
    ├── components/               # Navbar, Footer, Lightbox, Video Player, 3D Hero Canvas
    ├── data/                     # Central editable About/Studio config + generated manifest
    ├── hooks/                    # Reduced-motion & device performance hooks
    ├── lib/                      # Typed asset manifest helpers
    ├── sections/                 # Home page editorial sections
    └── types/                    # TypeScript interfaces
```

---

## Getting Started

```bash
npm install
npm run dev
```

`npm run dev` starts both:
1. The live `assets/` filesystem watcher (`scripts/generate-assets.ts --watch`)
2. The Next.js development server (`http://localhost:3000`)

To generate the manifest manually at any time:

```bash
npm run generate:assets
```

To create a production build:

```bash
npm run build
npm run start
```

---

## How to Manage Your Portfolio (`assets/`)

### 1. Adding Photos
Drop any image file (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`, `.jfif`, `.bmp`, `.tif`, `.tiff`, `.heic`, `.heif`, `.svg`) into `assets/photos/<category>/`, directly into `assets/photos/`, or anywhere inside `assets/`:

```text
assets/photos/cinematic/midnight-rooftop-frame.jpg
assets/photos/portraits/studio-session.webp
assets/photos/wedding/twilight-ceremony.jpg
```

- **Category** is derived automatically from the folder name (`cinematic` → `Cinematic`), defaulting to `Creative` if placed at the root of `assets/photos/`.
- **Title** is derived automatically from the filename (`midnight-rooftop-frame.jpg` → `Midnight Rooftop Frame`).
- Non-web formats (`.heic`, `.bmp`, `.tiff`) are automatically converted to optimized `.webp` during asset generation.
- Only categories containing at least one image appear in the filter bar on `/photos`.
- Newest modified files appear first across Home, `/photos`, and `/videos`.

### 2. Adding Videos
Drop any video file (`.mp4`, `.m4v`, `.webm`, `.mov`, `.mkv`, `.avi`, `.wmv`, `.flv`, `.3gp`, `.ogv`, `.mpeg`) into `assets/videos/<category>/`, directly into `assets/videos/`, or anywhere inside `assets/`:

```text
assets/videos/short-films/my-short-film.mp4
assets/videos/advertisements/brand-campaign.mp4
assets/videos/promotional/studio-reel.webm
```

#### Video Poster Thumbnails
1. **Manual poster (recommended for key art):** Place an image with the **same filename** inside `assets/thumbnails/` (e.g., `assets/thumbnails/my-short-film.jpg`), or next to the video file.
2. **Automatic extraction:** If no manual poster exists, `scripts/generate-assets.ts` automatically extracts a crisp WebP poster frame from the video into `public/media/generated-thumbnails/`.
3. **Designed fallback:** If neither is available, a custom Jasmika Sri Entertainment studio card renders automatically.

### 3. Optional Custom Metadata
Everything works with zero configuration. To customize titles, descriptions, categories, poster paths, or home-page `featured` status, edit `assets/metadata.json` (keyed by path relative to `assets/`) or place a `<filename>.meta.json` file alongside any asset:

```json
{
  "videos/short-films/my-short-film.mp4": {
    "title": "Echoes in Indigo",
    "description": "An experimental short shot on anamorphic primes.",
    "category": "Short Films",
    "featured": true
  }
}
```

### 4. Updating the Brand Logo
Replace `assets/branding/logo.webp` with your updated logo file (`.webp`, `.png`, `.jpg`) and run `npm run generate:assets` (or save while `npm run dev` is running). It updates across the navbar, footer, preloader, and Open Graph metadata automatically.

### 5. Updating Your About Me Page
Open `src/data/site.ts` and edit `ABOUT_DATA` to fill in your introduction, story, skills, experience timeline, email, phone, location, and social links.
