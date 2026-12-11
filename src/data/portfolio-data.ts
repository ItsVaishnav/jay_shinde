/**
 * Centralized portfolio configuration for Jay Shinde.
 * Update social links, contact details, photos, videos, and portfolio items here.
 */

export const CREATOR_PROFILE = {
  name: "JAY SHINDE",
  handle: "@jayshinde_001",
  roleTitle:
    "Cinematographer | Videographer | Video Editor | Graphic Designer | Content Creator | Digital Promoter | Web Solutions",
  positioning:
    "Full-Service Creative Digital Creator, Video Production & Web Solutions",
  tagline: "Turning Ideas Into Creative Visual Experiences!",
  footerTagline: "Creativity Meets Strategy.",
  heroVideoUrl: "" as string, // Optional: drop a file at /public/videos/hero-reel.mp4 and set "/videos/hero-reel.mp4"
  introParagraphs: [
    "I am a passionate Creative Digital Creator with 6+ years of video editing experience. I specialize in cinematic video shooting, professional videography, video editing, graphic designing, content creation, promotional campaigns, and modern website solutions for brands, businesses, shops, and mobile applications.",
    "I create cinematic visuals, professional promotional videos, engaging Instagram Reels, creative graphics, digital marketing content, and custom portfolio & business websites.",
    "I have built an Instagram audience of 18K+ followers and help businesses grow their digital presence through creative content, high-converting web experiences, and effective promotions.",
  ],
  contact: {
    whatsappNumber: "8767414205",
    whatsappDisplay: "+91 87674 14205",
    whatsappUrl:
      "https://wa.me/918767414205?text=Hi%20Jay%2C%20I%20would%20like%20to%20collaborate%20on%20a%20creative%20or%20website%20project.",
    email: "jay47392@gmail.com",
    emailUrl: "mailto:jay47392@gmail.com",
    instagramUrl:
      "https://www.instagram.com/jayshinde_001?avpt=MWdmNTl1Z3JzaGtzMw==",
    facebookUrl:
      "https://www.facebook.com/share/1CNMje2yh8/?mibextid=wwXIfr",
  },
  photos: {
    heroLounge: "/images/jay/jay-lounge.jpg",
    mountainClouds: "/images/jay/jay-mountain.jpg",
    streetAction: "/images/jay/jay-street.jpg",
    outdoorSeated: "/images/jay/jay-outdoor.jpg",
    candidPortrait: "/images/jay/jay-portrait.jpg",
    gazeboLifestyle: "/images/jay/jay-gazebo.jpg",
  },
} as const;

export const MARQUEE_ITEMS = [
  "CINEMATOGRAPHY",
  "VIDEO EDITING",
  "INSTAGRAM REELS",
  "GRAPHIC DESIGNING",
  "BRAND PROMOTIONS",
  "PORTFOLIO WEBSITES",
  "BUSINESS WEB SOLUTIONS",
  "APP PROMOTIONS",
] as const;

export const ABOUT_PARAGRAPHS = [
  "I am a multi-skilled Digital Creator with expertise in cinematography, professional video shooting, videography, video editing, graphic designing, content creation, social media management, digital promotions, and modern website solutions.",
  "I have 6+ years of experience in mobile video editing and can recreate different editing styles, transitions, effects, and professional video concepts.",
  "I also shoot cinematic videos and promotional content for different types of businesses, brands, shops, products, and digital platforms.",
  "From creative planning and video shooting to editing, color grading, and final delivery, I can handle the complete creative production process.",
  "Beyond video and social content, we also design and build responsive Portfolio Websites and Business Website Solutions so creators, shops, and brands have a complete online home.",
  "Currently pursuing an MBA, combining creativity with business knowledge and marketing skills.",
  "My goal is to help businesses and brands build their identity and connect with their audience through creative storytelling.",
] as const;

export interface ServiceCategory {
  code: string;
  id: string;
  title: string;
  subtitle: string;
  image: string;
  items: readonly string[];
}

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  {
    code: "A",
    id: "video-editing",
    title: "Video Editing",
    subtitle: "High-retention cuts, cinematic pacing, and signature visual rhythm.",
    image: CREATOR_PROFILE.photos.heroLounge,
    items: [
      "Instagram Reels Editing",
      "YouTube Shorts Editing",
      "Cinematic Video Editing",
      "Trending Style Editing",
      "Promotional Video Editing",
      "Business Advertisement Editing",
      "Professional Mobile Video Editing",
      "Color Grading",
      "Sound Design",
      "Creative Transitions & Effects",
    ],
  },
  {
    code: "B",
    id: "cinematography",
    title: "Cinematography & Professional Video Shooting",
    subtitle: "Full-scale location shoots engineered for brands, stores, and events.",
    image: CREATOR_PROFILE.photos.mountainClouds,
    items: [
      "Cinematic Video Shooting",
      "Professional Videography",
      "Commercial Video Shooting",
      "Clothing & Fashion Shoots",
      "Product Video Shoots",
      "Shop & Business Promotional Shoots",
      "Instagram Reels Shooting",
      "YouTube Video Shooting",
      "Food & Restaurant Video Shoots",
      "Lifestyle Video Shooting",
      "Event Video Coverage",
      "Brand Promotional Shoots",
      "Outdoor & Location Shooting",
      "Creative Concept Shooting",
      "All-Type Promotional Video Shooting",
    ],
  },
  {
    code: "C",
    id: "graphic-designing",
    title: "Graphic Designing",
    subtitle: "Scroll-stopping visual identity, posters, and marketing creatives.",
    image: CREATOR_PROFILE.photos.candidPortrait,
    items: [
      "Social Media Posters",
      "Logo Design",
      "Branding Design",
      "Festival Posters",
      "Business Creatives",
      "Promotional Banners",
      "Instagram Post Designs",
      "Advertising Creatives",
      "Digital Marketing Graphics",
      "Thumbnail Designing",
    ],
  },
  {
    code: "D",
    id: "content-creation",
    title: "Content Creation",
    subtitle: "Audience-first storytelling crafted for modern social feeds.",
    image: CREATOR_PROFILE.photos.streetAction,
    items: [
      "Instagram Reels",
      "YouTube Shorts",
      "Product Videos",
      "Clothing Store Promotional Videos",
      "Business Reels",
      "Lifestyle Content",
      "Creative Storytelling",
      "Brand Collaborations",
      "Social Media Content",
      "Promotional Campaign Content",
    ],
  },
  {
    code: "E",
    id: "business-promotions",
    title: "Business & Shop Promotions",
    subtitle: "Driving footfall and brand recall for stores, showrooms, and eateries.",
    image: CREATOR_PROFILE.photos.outdoorSeated,
    items: [
      "Clothing Store Promotions",
      "Retail Shop Promotions",
      "Local Business Promotions",
      "Product Promotions",
      "Restaurant & Food Business Promotions",
      "Showroom Promotions",
      "Brand Awareness Campaigns",
      "Business Advertisement Videos",
      "All-Type Shop Promotions",
    ],
  },
  {
    code: "F",
    id: "digital-app-promotions",
    title: "Digital & App Promotions",
    subtitle: "Targeted digital campaigns built to scale apps and online platforms.",
    image: CREATOR_PROFILE.photos.gazeboLifestyle,
    items: [
      "Mobile Application Promotions",
      "App Advertisement Videos",
      "Instagram App Promotions",
      "Digital Marketing Campaigns",
      "Brand Awareness Content",
      "Product Marketing",
      "Online Platform Promotions",
    ],
  },
  {
    code: "G",
    id: "influencer-marketing",
    title: "Influencer Marketing",
    subtitle: "Leveraging 18K+ organic reach for authentic brand partnerships.",
    image: CREATOR_PROFILE.photos.heroLounge,
    items: [
      "Instagram Paid Promotions",
      "Brand Collaborations",
      "Product Promotions",
      "Brand Ambassador Activities",
      "Social Media Influencer Campaigns",
      "Sponsored Content",
      "Business Collaborations",
    ],
  },
  {
    code: "H",
    id: "website-solutions",
    title: "Portfolio & Other Website Solutions",
    subtitle:
      "Modern, responsive websites crafted to showcase creators, shops, and businesses online.",
    image: CREATOR_PROFILE.photos.mountainClouds,
    items: [
      "Personal Portfolio Websites",
      "Creator & Influencer Showcase Sites",
      "Business & Retail Shop Websites",
      "Clothing Brand & Product Landing Pages",
      "Startup & Agency Websites",
      "Mobile-First Responsive UI/UX",
      "Interactive Animations & Smooth Scrolling",
      "WhatsApp & Lead Form Integration",
    ],
  },
] as const;

export interface ProductionStep {
  step: string;
  title: string;
  description: string;
}

export const PRODUCTION_PROCESS: readonly ProductionStep[] = [
  {
    step: "01",
    title: "Concept Development",
    description: "Understanding the brand and creating creative ideas.",
  },
  {
    step: "02",
    title: "Creative Planning",
    description: "Planning the shoot, locations, and content strategy.",
  },
  {
    step: "03",
    title: "Cinematography",
    description: "Capturing cinematic and professional visuals.",
  },
  {
    step: "04",
    title: "Professional Video Shooting",
    description:
      "Shooting different types of promotional, commercial, and creative videos.",
  },
  {
    step: "05",
    title: "Video Editing",
    description: "Editing and creating engaging videos.",
  },
  {
    step: "06",
    title: "Color Grading",
    description: "Enhancing the visual quality.",
  },
  {
    step: "07",
    title: "Sound Design",
    description: "Adding suitable music and audio effects.",
  },
  {
    step: "08",
    title: "Final Delivery",
    description: "Delivering polished content ready for social media and marketing.",
  },
] as const;

export interface AchievementStat {
  value?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export const ACHIEVEMENTS_COUNTERS: readonly AchievementStat[] = [
  {
    value: 18,
    suffix: "K+",
    label: "Instagram Followers",
    detail: "Organic audience built through consistent Reels & visual storytelling",
  },
  {
    value: 6,
    suffix: "+",
    label: "Years of Editing Experience",
    detail: "Mastery of mobile editing, transitions, pacing, and creative concepts",
  },
  {
    value: 8,
    suffix: " Pillars",
    label: "Creative & Web Solutions",
    detail: "Cinematography, editing, design, content, promotions & websites",
  },
  {
    value: 8,
    suffix: " Steps",
    label: "End-to-End Production",
    detail: "Concept to final graded & sound-designed delivery under one roof",
  },
] as const;

export const ACHIEVEMENT_BADGES = [
  "18K+ Instagram Followers",
  "6+ Years of Editing Experience",
  "Multiple Promotional Projects",
  "Cinematography & Video Shooting Experience",
  "Video Editing & Graphic Designing",
  "Business & Shop Promotions",
  "App Promotion Experience",
  "Portfolio & Business Website Solutions",
  "Personal & Team Instagram Content Creation",
] as const;

export interface ExperienceItem {
  role: string;
  highlight: string;
  description: string;
}

export const EXPERIENCE_TIMELINE: readonly ExperienceItem[] = [
  {
    role: "Independent Video Editor",
    highlight: "6+ Years of Experience",
    description:
      "Delivering high-retention mobile video edits, trending transitions, sound design, and color-graded reels across varied visual styles.",
  },
  {
    role: "Cinematographer & Videographer",
    highlight: "Cinematic & Promotional Shooting",
    description:
      "Shooting commercial, lifestyle, outdoor, and brand promotional visuals with intentional framing, lighting, and camera movement.",
  },
  {
    role: "Instagram Content Creator",
    highlight: "18K+ Followers",
    description:
      "Growing an engaged community on @jayshinde_001 through relatable storytelling, cinematic reels, and consistent visual quality.",
  },
  {
    role: "Business Promoter",
    highlight: "Retail & Local Businesses",
    description:
      "Promoting clothing shops, retail stores, showrooms, food outlets, and local businesses with scroll-stopping promotional campaigns.",
  },
  {
    role: "App Promoter",
    highlight: "Mobile Application Campaigns",
    description:
      "Producing targeted app advertisement videos and Instagram promotion reels to drive awareness and digital adoption.",
  },
  {
    role: "Brand Ambassador",
    highlight: "Mess Club",
    description:
      "Associated with Mess Club as a Brand Ambassador, representing the brand across creative content and promotional activities.",
  },
  {
    role: "Video Production & Web Solutions",
    highlight: "Complete Digital Presence",
    description:
      "Managing end-to-end video production alongside Portfolio Websites and Other Website Solutions for creators and businesses.",
  },
  {
    role: "Social Media Creator",
    highlight: "Personal & Team Accounts",
    description:
      "Creating cohesive content calendars, reels, and creative visuals for both my personal Instagram account and my team's Instagram account.",
  },
] as const;

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Cinematography",
  "Professional Video Shooting",
  "Video Editing",
  "Graphic Designing",
  "Instagram Reels",
  "Shop Promotions",
  "Clothing Store Promotions",
  "Product Shoots",
  "App Promotions",
  "Brand Collaborations",
  "Content Creation",
  "Commercial Advertisements",
  "Portfolio Websites",
  "Website Solutions",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  tags: readonly Exclude<PortfolioCategory, "All">[];
  shortDescription: string;
  thumbnail: string;
  aspectRatio: "16:9" | "9:16" | "4:5";
  videoUrl: string; // Replace with actual .mp4 path or embed link when ready
  deliverables: readonly string[];
  isPlaceholder: boolean;
}

/**
 * Editable portfolio showcase slots.
 * Replace `thumbnail`, `title`, `shortDescription`, and `videoUrl` with your actual projects anytime.
 */
export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  {
    id: "slot-cinematography",
    title: "Cinematic Visual Reel — Showcase Slot",
    category: "Cinematography",
    tags: ["Cinematography", "Professional Video Shooting"],
    shortDescription:
      "Placeholder project slot for a cinematic outdoor/location film showcasing framing, camera movement, and color grading.",
    thumbnail: CREATOR_PROFILE.photos.mountainClouds,
    aspectRatio: "16:9",
    videoUrl: "",
    deliverables: ["Concept & Storyboard", "Cinematic Shooting", "Color Grading"],
    isPlaceholder: true,
  },
  {
    id: "slot-reels-edit",
    title: "High-Retention Instagram Reel — Showcase Slot",
    category: "Instagram Reels",
    tags: ["Instagram Reels", "Video Editing", "Content Creation"],
    shortDescription:
      "Placeholder project slot for a fast-paced Instagram Reel featuring beat-synced cuts, transitions, and sound design.",
    thumbnail: CREATOR_PROFILE.photos.heroLounge,
    aspectRatio: "9:16",
    videoUrl: "",
    deliverables: ["Reels Shooting", "Mobile Video Editing", "Sound Design"],
    isPlaceholder: true,
  },
  {
    id: "slot-clothing-promo",
    title: "Clothing Store Promotional Shoot — Showcase Slot",
    category: "Clothing Store Promotions",
    tags: [
      "Clothing Store Promotions",
      "Shop Promotions",
      "Commercial Advertisements",
    ],
    shortDescription:
      "Placeholder project slot for a fashion & apparel store promo reel highlighting outfits, styling, and store ambiance.",
    thumbnail: CREATOR_PROFILE.photos.streetAction,
    aspectRatio: "9:16",
    videoUrl: "",
    deliverables: ["Fashion Shoot", "Promotional Edit", "Campaign Hook"],
    isPlaceholder: true,
  },
  {
    id: "slot-shop-promo",
    title: "Retail & Local Business Promo — Showcase Slot",
    category: "Shop Promotions",
    tags: [
      "Shop Promotions",
      "Professional Video Shooting",
      "Commercial Advertisements",
    ],
    shortDescription:
      "Placeholder project slot for a retail showroom or cafe promotional video built to attract local customers.",
    thumbnail: CREATOR_PROFILE.photos.outdoorSeated,
    aspectRatio: "9:16",
    videoUrl: "",
    deliverables: ["Location Shoot", "Business Ad Edit", "Final Delivery"],
    isPlaceholder: true,
  },
  {
    id: "slot-product-shoot",
    title: "Product Spotlight Film — Showcase Slot",
    category: "Product Shoots",
    tags: ["Product Shoots", "Cinematography", "Video Editing"],
    shortDescription:
      "Placeholder project slot for a commercial product shoot with close-up detail shots, lighting, and crisp transitions.",
    thumbnail: CREATOR_PROFILE.photos.candidPortrait,
    aspectRatio: "4:5",
    videoUrl: "",
    deliverables: ["Product Lighting", "Macro Shots", "Color Grade"],
    isPlaceholder: true,
  },
  {
    id: "slot-app-promo",
    title: "Mobile App Promotion Campaign — Showcase Slot",
    category: "App Promotions",
    tags: ["App Promotions", "Content Creation", "Brand Collaborations"],
    shortDescription:
      "Placeholder project slot for a mobile application promo reel demonstrating app features through creator storytelling.",
    thumbnail: CREATOR_PROFILE.photos.gazeboLifestyle,
    aspectRatio: "9:16",
    videoUrl: "",
    deliverables: ["Script & Hook", "App Demo Integration", "Paid Promo"],
    isPlaceholder: true,
  },
  {
    id: "slot-graphic-design",
    title: "Brand Poster & Creative Suite — Showcase Slot",
    category: "Graphic Designing",
    tags: ["Graphic Designing", "Brand Collaborations"],
    shortDescription:
      "Placeholder project slot for social media posters, festival creatives, thumbnails, and promotional ad banners.",
    thumbnail: CREATOR_PROFILE.photos.heroLounge,
    aspectRatio: "4:5",
    videoUrl: "",
    deliverables: ["Poster Design", "Branding Assets", "Ad Creatives"],
    isPlaceholder: true,
  },
  {
    id: "slot-brand-collab",
    title: "Creator Brand Collaboration — Showcase Slot",
    category: "Brand Collaborations",
    tags: ["Brand Collaborations", "Content Creation", "Instagram Reels"],
    shortDescription:
      "Placeholder project slot for sponsored influencer campaigns and brand ambassador visual storytelling.",
    thumbnail: CREATOR_PROFILE.photos.mountainClouds,
    aspectRatio: "9:16",
    videoUrl: "",
    deliverables: ["Creative Concept", "Reel Production", "Audience Reach"],
    isPlaceholder: true,
  },
  {
    id: "slot-website-solutions",
    title: "Portfolio & Business Website — Showcase Slot",
    category: "Portfolio Websites",
    tags: ["Portfolio Websites", "Website Solutions"],
    shortDescription:
      "Placeholder project slot for responsive portfolio websites, business landing pages, and brand web solutions with smooth scrolling.",
    thumbnail: CREATOR_PROFILE.photos.candidPortrait,
    aspectRatio: "16:9",
    videoUrl: "",
    deliverables: ["Responsive UI/UX", "Smooth Scroll & Motion", "Lead Capture"],
    isPlaceholder: true,
  },
] as const;

export const WHY_CHOOSE_ME = [
  "6+ Years of Creative Experience",
  "Cinematic Video Shooting Skills",
  "Professional Videography",
  "Professional Mobile Video Editing Skills",
  "Creative & Unique Content Ideas",
  "Complete Video Production",
  "Graphic Designing Skills",
  "Business Promotion Experience",
  "18K+ Instagram Audience",
  "Portfolio Websites & Web Solutions",
  "Multiple Creative Skills Under One Roof",
  "Understanding of Marketing and Business Through MBA Studies",
] as const;

export const COLLABORATION_SERVICES = [
  "Paid Promotions",
  "Brand Collaborations",
  "Product Promotions",
  "Shop Promotions",
  "App Promotions",
  "Cinematic Video Shoots",
  "Professional Videography",
  "Commercial Advertisements",
  "Promotional Reels",
  "Video Editing Projects",
  "Graphic Designing Projects",
  "Complete Video Production",
  "Portfolio Website Development",
  "Business & Other Website Solutions",
] as const;
