export interface NavItem {
  label: string;
  href: "/" | "/photos" | "/videos" | "/about";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  iconName:
    | "Film"
    | "Camera"
    | "Clapperboard"
    | "Megaphone"
    | "Sparkles"
    | "BookOpen"
    | "Scissors"
    | "Layers";
}

export interface SkillItem {
  name: string;
  level: string;
  summary: string;
  focus: string[];
}

export interface ExperienceItem {
  organization: string;
  position: string;
  duration: string;
  description: string;
  achievements: string[];
}

export interface StoryField {
  key: string;
  label: string;
  content: string;
}

export const SITE_CONFIG = {
  brandName: "JASMIKA SRI ENTERTAINMENT",
  shortName: "JASMIKA SRI",
  tagline: "Turning Creative Visions Into Visual Experiences.",
  supportingText:
    "Where imagination meets creativity, and every frame tells a story.",
  brandStatement: "WE DON'T JUST CREATE CONTENT. WE CREATE EXPERIENCES.",
  philosophyStatement: "CREATIVITY HAS NO LIMITS. EVERY FRAME HAS A STORY.",
  siteUrl: "https://jasmikasrientertainment.com",
  copyrightYear: 2026,
  navItems: [
    { label: "Home", href: "/" },
    { label: "Photos", href: "/photos" },
    { label: "Videos", href: "/videos" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
};

export const CREATIVE_SERVICES: ServiceItem[] = [
  {
    id: "cinematic-video-production",
    title: "Cinematic Video Production",
    description:
      "End-to-end 4K/6K production from atmospheric lighting design and camera movement to final theatrical master.",
    tag: "01 / PRODUCTION",
    iconName: "Film",
  },
  {
    id: "photography",
    title: "Photography",
    description:
      "Editorial portraits, high-contrast commercial stills, architecture, live events, and timeless narrative frames.",
    tag: "02 / STILLS",
    iconName: "Camera",
  },
  {
    id: "short-film-production",
    title: "Short Film Production",
    description:
      "Director-driven narrative shorts crafted with festival-grade pacing, color science, and evocative soundscapes.",
    tag: "03 / NARRATIVE",
    iconName: "Clapperboard",
  },
  {
    id: "advertisement-production",
    title: "Advertisement Production",
    description:
      "Precision brand commercials engineered to elevate luxury products, launches, and cultural campaigns.",
    tag: "04 / COMMERCIAL",
    iconName: "Megaphone",
  },
  {
    id: "promotional-videos",
    title: "Promotional Videos",
    description:
      "High-impact sizzle reels, launch teasers, and social-first motion assets tailored for modern audiences.",
    tag: "05 / CAMPAIGNS",
    iconName: "Sparkles",
  },
  {
    id: "creative-storytelling",
    title: "Creative Storytelling",
    description:
      "Concept development, visual treatments, lookbooks, and emotional narrative arcs built from the ground up.",
    tag: "06 / DIRECTION",
    iconName: "BookOpen",
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description:
      "Rhythmic editorial assembly, bespoke color grading, sound design, and seamless VFX finishing.",
    tag: "07 / POST",
    iconName: "Scissors",
  },
  {
    id: "branding-visual-content",
    title: "Branding & Visual Content",
    description:
      "Cohesive visual identity systems, key art, and multi-platform motion packages for studios and creators.",
    tag: "08 / IDENTITY",
    iconName: "Layers",
  },
];

/**
 * ============================================================================
 * EDITABLE ABOUT ME DATA — Update all personal information directly below.
 * ============================================================================
 */
export const ABOUT_DATA = {
  heading: "Jasmika Sri Entertainment",
  namePlaceholder: "[Aluka Ramesh]",
  roleLabel: "[FOUNDER & CREATIVE DIRECTOR — EDIT ROLE]",
  introPlaceholder: "[WRITE YOUR PROFESSIONAL INTRODUCTION HERE]",
  journeyPlaceholder:
    "[DESCRIBE YOUR CREATIVE JOURNEY, PASSION, EXPERIENCE, AND VISION IN DETAIL.]",

  story: [
    {
      key: "background",
      label: "My Background",
      content: "[ADD YOUR BACKGROUND AND EARLY CREATIVE ROOTS HERE]",
    },
    {
      key: "how-i-started",
      label: "How I Started",
      content: "[SHARE HOW YOU PICKED UP YOUR FIRST CAMERA OR STARTED CREATING]",
    },
    {
      key: "creative-journey",
      label: "My Creative Journey",
      content: "[DESCRIBE THE EVOLUTION OF YOUR STYLE AND STUDIO VISION]",
    },
    {
      key: "inspiration",
      label: "My Inspiration",
      content: "[LIST THE FILMMAKERS, PHOTOGRAPHERS, ART, OR STORIES THAT INSPIRE YOU]",
    },
    {
      key: "achievements",
      label: "My Achievements",
      content: "[HIGHLIGHT KEY MILESTONES, AWARDS, OR FEATURED PRODUCTIONS]",
    },
    {
      key: "future-goals",
      label: "My Future Goals",
      content: "[OUTLINE YOUR UPCOMING CREATIVE AMBITIONS AND STUDIO ROADMAP]",
    },
  ] satisfies StoryField[],

  skills: [
    {
      name: "Photography",
      level: "Core Discipline",
      summary: "[EDIT SUMMARY: Portrait, Editorial, Event & Fine-Art Stills]",
      focus: ["Editorial Lighting", "Composition", "Color Science"],
    },
    {
      name: "Cinematography",
      level: "Core Discipline",
      summary: "[EDIT SUMMARY: Anamorphic Framing, Camera Movement & Mood]",
      focus: ["Camera Craft", "Lens Language", "Atmospheric Lighting"],
    },
    {
      name: "Video Production",
      level: "Full Pipeline",
      summary: "[EDIT SUMMARY: Pre-Production, On-Set Execution & Delivery]",
      focus: ["Pre-Visualization", "Set Direction", "Production Flow"],
    },
    {
      name: "Video Editing",
      level: "Post-Production",
      summary: "[EDIT SUMMARY: Narrative Pacing, Color Grading & Sound Sync]",
      focus: ["Rhythmic Cut", "DI Color Grading", "Sound Design"],
    },
    {
      name: "Direction",
      level: "Creative Lead",
      summary: "[EDIT SUMMARY: Guiding Talent, Crews & Visual Cohesion]",
      focus: ["Storyboarding", "Performance", "Visual Tone"],
    },
    {
      name: "Creative Storytelling",
      level: "Concept & Script",
      summary: "[EDIT SUMMARY: Emotional Arcs, Treatments & Brand Narratives]",
      focus: ["Concept Design", "Scriptwriting", "Pacing"],
    },
    {
      name: "Advertising",
      level: "Commercial",
      summary: "[EDIT SUMMARY: Brand Films, Product Spots & Launch Campaigns]",
      focus: ["Brand Strategy", "Product Lighting", "Campaign Cuts"],
    },
    {
      name: "Visual Design",
      level: "Art Direction",
      summary: "[EDIT SUMMARY: Key Art, Typography, Motion Graphics & Identity]",
      focus: ["Art Direction", "Motion Design", "Brand Systems"],
    },
  ] satisfies SkillItem[],

  experience: [
    {
      organization: "[COMPANY OR ORGANIZATION NAME 01]",
      position: "[POSITION / TITLE]",
      duration: "[START YEAR — PRESENT]",
      description:
        "[DESCRIBE YOUR ROLE, CREATIVE RESPONSIBILITIES, AND PRODUCTION SCOPE HERE.]",
      achievements: [
        "[KEY PROJECT OR ACHIEVEMENT 01]",
        "[KEY PROJECT OR ACHIEVEMENT 02]",
      ],
    },
    {
      organization: "[COMPANY OR ORGANIZATION NAME 02]",
      position: "[POSITION / TITLE]",
      duration: "[START YEAR — END YEAR]",
      description:
        "[DESCRIBE YOUR CONTRIBUTIONS, COLLABORATIONS, AND VISUAL OUTPUTS HERE.]",
      achievements: [
        "[KEY PROJECT OR ACHIEVEMENT 01]",
        "[KEY PROJECT OR ACHIEVEMENT 02]",
      ],
    },
    {
      organization: "[FREELANCE / INDEPENDENT PRODUCTIONS]",
      position: "[CREATIVE DIRECTOR / FILMMAKER]",
      duration: "[START YEAR — END YEAR]",
      description:
        "[DESCRIBE INDEPENDENT SHORT FILMS, PHOTOGRAPHY COMMISSIONS, OR BRAND CAMPAIGNS.]",
      achievements: [
        "[KEY PROJECT OR ACHIEVEMENT 01]",
        "[KEY PROJECT OR ACHIEVEMENT 02]",
      ],
    },
  ] satisfies ExperienceItem[],

  contact: {
    email: "contact@jasmikasrientertainment.com",
    emailLabel: "[your-email@jasmikasrientertainment.com]",
    phone: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    location: "[CITY, COUNTRY — EDIT LOCATION]",
    socials: [
      {
        name: "Instagram",
        handle: "[@jasmikasrientertainment]",
        href: "https://instagram.com/",
      },
      {
        name: "YouTube",
        handle: "[Jasmika Sri Entertainment]",
        href: "https://youtube.com/",
      },
      {
        name: "Facebook",
        handle: "[Jasmika Sri Entertainment]",
        href: "https://facebook.com/",
      },
      {
        name: "Vimeo",
        handle: "[Jasmika Sri Studio]",
        href: "https://vimeo.com/",
      },
    ],
  },
};
