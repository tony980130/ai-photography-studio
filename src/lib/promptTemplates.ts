export interface PromptTemplate {
  id: string;
  name: string;
  category: string;
  template: string;
  description: string;
  tags: string[];
  avgPrice: string;
}

export const categories = [
  { id: "headshots", name: "Professional Headshots", emoji: "🧑‍💼", color: "#f15b2a" },
  { id: "product", name: "Product Photography", emoji: "📦", color: "#0f766e" },
  { id: "social", name: "Social Media Content", emoji: "📱", color: "#0ea5e9" },
  { id: "events", name: "Event Photography", emoji: "🎉", color: "#f59e0b" },
  { id: "portraits", name: "Portrait Styles", emoji: "🎨", color: "#8b5cf6" },
  { id: "marketing", name: "Business Marketing", emoji: "📣", color: "#22c55e" },
  { id: "real-estate", name: "Real Estate Staging", emoji: "🏠", color: "#14b8a6" },
  { id: "fashion", name: "Fashion Lookbooks", emoji: "👗", color: "#ec4899" },
];

export const promptTemplates: PromptTemplate[] = [
  // Professional Headshots (focus)
  {
    id: "headshot-exec",
    name: "Executive Studio",
    category: "headshots",
    template: "professional executive headshot of {subject}, soft studio lighting, neutral gray backdrop, tailored business attire, confident expression, sharp eye focus, LinkedIn-ready",
    description: "Classic corporate headshot with studio polish",
    tags: ["linkedin", "corporate", "studio"],
    avgPrice: "$12-24",
  },
  {
    id: "headshot-office",
    name: "Natural Office Light",
    category: "headshots",
    template: "modern professional headshot of {subject}, bright office background softly blurred, natural window light, approachable smile, clean color grading",
    description: "Warm, approachable headshot for teams",
    tags: ["team", "office", "natural"],
    avgPrice: "$12-24",
  },
  {
    id: "headshot-creative",
    name: "Creative Color Backdrop",
    category: "headshots",
    template: "creative professional portrait of {subject}, bold color backdrop, soft rim lighting, modern business casual outfit, confident posture, vibrant yet polished",
    description: "Standout headshot with color pop",
    tags: ["creative", "modern", "brand"],
    avgPrice: "$15-28",
  },
  {
    id: "headshot-outdoor",
    name: "Urban Outdoor",
    category: "headshots",
    template: "professional outdoor headshot of {subject}, downtown city bokeh, golden hour light, business casual, crisp detail, cinematic tones",
    description: "Polished outdoor headshot with depth",
    tags: ["outdoor", "bokeh", "executive"],
    avgPrice: "$14-26",
  },
  // Product Photography
  {
    id: "prod-white-bg",
    name: "Clean White Studio",
    category: "product",
    template: "{subject} centered on seamless white background, soft even studio lighting, high-resolution commercial product photography, crisp edges, no harsh shadows",
    description: "E-commerce product shot on white",
    tags: ["e-commerce", "shopify", "catalog"],
    avgPrice: "$8-16",
  },
  {
    id: "prod-lifestyle",
    name: "Lifestyle Countertop",
    category: "product",
    template: "{subject} styled in a bright kitchen scene, morning sunlight, shallow depth of field, warm tones, authentic lifestyle product photography",
    description: "Real-life product context",
    tags: ["lifestyle", "amazon", "ugc"],
    avgPrice: "$10-18",
  },
  {
    id: "prod-floating",
    name: "Floating Minimal",
    category: "product",
    template: "{subject} floating above a soft gradient background, subtle shadow, clean minimal aesthetic, premium product showcase, sharp detail",
    description: "Modern floating product hero",
    tags: ["minimal", "premium", "hero"],
    avgPrice: "$12-20",
  },
  // Social Media Content
  {
    id: "social-square",
    name: "Square Social Pop",
    category: "social",
    template: "{subject} framed for 1:1 social post, vibrant gradient background, bold lighting, high contrast, trendy editorial styling",
    description: "Optimized for Instagram feed",
    tags: ["instagram", "square", "trendy"],
    avgPrice: "$6-12",
  },
  {
    id: "social-flatlay",
    name: "Creator Flat Lay",
    category: "social",
    template: "overhead flat lay of {subject}, pastel surface, props arranged for storytelling, soft diffused light, influencer aesthetic",
    description: "Creator-style flat lay",
    tags: ["creator", "flat-lay", "story"],
    avgPrice: "$6-12",
  },
  {
    id: "social-reel",
    name: "Reel Cover",
    category: "social",
    template: "{subject} centered with dramatic spotlight, vertical 9:16 composition, bold background shape, punchy color grading, attention-grabbing",
    description: "Vertical cover for reels/shorts",
    tags: ["reels", "vertical", "cover"],
    avgPrice: "$6-12",
  },
  // Event Photography
  {
    id: "event-birthday",
    name: "Birthday Celebration",
    category: "events",
    template: "event photo of {subject}, joyful birthday celebration, confetti in the air, warm ambient lighting, candid smiles, natural color grading",
    description: "Vibrant birthday memories",
    tags: ["birthday", "candid", "joy"],
    avgPrice: "$10-20",
  },
  {
    id: "event-milestone",
    name: "Milestone Toast",
    category: "events",
    template: "celebratory event shot of {subject}, guests raising glasses, soft bokeh lights, elegant atmosphere, crisp focus on faces",
    description: "Milestone or celebration toast",
    tags: ["celebration", "toast", "bokeh"],
    avgPrice: "$10-20",
  },
  // Portrait Styles
  {
    id: "portrait-family",
    name: "Family Portrait",
    category: "portraits",
    template: "family portrait of {subject}, soft natural light, neutral background, warm tones, candid-yet-posed, timeless feel",
    description: "Classic family portrait",
    tags: ["family", "warm", "timeless"],
    avgPrice: "$12-22",
  },
  {
    id: "portrait-noir",
    name: "Cinematic Noir",
    category: "portraits",
    template: "artistic portrait of {subject}, dramatic side lighting, high contrast, monochrome tones, cinematic noir style",
    description: "Moody black-and-white portrait",
    tags: ["noir", "dramatic", "artistic"],
    avgPrice: "$12-22",
  },
  {
    id: "portrait-editorial",
    name: "Painterly Editorial",
    category: "portraits",
    template: "editorial portrait of {subject}, painterly texture, soft color palette, gentle glow, fashion magazine aesthetic",
    description: "Editorial portrait with painterly finish",
    tags: ["editorial", "painterly", "soft"],
    avgPrice: "$14-24",
  },
  // Business Marketing
  {
    id: "marketing-team",
    name: "Team About Page",
    category: "marketing",
    template: "professional team photo of {subject}, cohesive wardrobe, bright office background, friendly tone, clean corporate composition",
    description: "Consistent team imagery",
    tags: ["team", "about", "brand"],
    avgPrice: "$14-24",
  },
  {
    id: "marketing-hero",
    name: "Brand Hero Shot",
    category: "marketing",
    template: "{subject} in a wide hero composition, dramatic lighting, minimal background, premium brand feel, suitable for website hero",
    description: "Marketing hero for landing pages",
    tags: ["hero", "website", "campaign"],
    avgPrice: "$14-24",
  },
  // Real Estate Staging
  {
    id: "re-living-room",
    name: "Bright Living Room",
    category: "real-estate",
    template: "real estate interior of {subject}, bright staged living room, natural daylight, wide-angle lens, clean lines, inviting atmosphere",
    description: "Staged interior with airy light",
    tags: ["interior", "staging", "listing"],
    avgPrice: "$12-22",
  },
  {
    id: "re-twilight",
    name: "Twilight Exterior",
    category: "real-estate",
    template: "exterior shot of {subject}, twilight blue hour lighting, warm interior glow, crisp architectural lines, curb appeal",
    description: "Premium twilight exterior",
    tags: ["exterior", "twilight", "curb-appeal"],
    avgPrice: "$12-22",
  },
  // Fashion Lookbooks
  {
    id: "fashion-studio",
    name: "Studio Lookbook",
    category: "fashion",
    template: "fashion lookbook image of {subject}, seamless studio backdrop, softbox lighting, full-body pose, editorial styling",
    description: "Clean studio lookbook",
    tags: ["lookbook", "studio", "editorial"],
    avgPrice: "$16-28",
  },
  {
    id: "fashion-street",
    name: "Street Style",
    category: "fashion",
    template: "street style photo of {subject}, urban backdrop, natural daylight, candid movement, high-fashion energy",
    description: "Urban fashion vibe",
    tags: ["street", "urban", "fashion"],
    avgPrice: "$16-28",
  },
  {
    id: "fashion-detail",
    name: "Fabric Detail",
    category: "fashion",
    template: "close-up fashion detail of {subject}, textured fabric, soft directional light, premium editorial feel, sharp focus",
    description: "Detail-rich fashion close-up",
    tags: ["detail", "fabric", "editorial"],
    avgPrice: "$12-20",
  },
];
