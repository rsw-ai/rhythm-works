export const brand = {
  name: "Rhythm StoryWorks",
  short: "RS",
  tagline: "Where Stories Find Their Own Rhythm.",
  subline: "Content. Shooting. Editing. Brand Building.",
  about:
    "At Rhythm StoryWorks, we craft compelling digital narratives that elevate brands. We combine creative video production, strategic content roadmaps, and targeted distribution to deliver long-term audience engagement and measurable growth for every client.",
  email: "rhythmstoryworks@gmail.com",
  phone: "+91 79891 44036",
  phones: ["+91 79891 44036", "+91 96521 55407", "+91 91181 18114"],
  whatsapp: "917989144036",
  website: "https://www.rhythmstoryworks.com",
  websiteLabel: "www.rhythmstoryworks.com",
  address: "Hyderabad, India",
  instagram: "https://www.instagram.com/rhythmstoryworks.media",
  instagramHandle: "rhythmstoryworks.media",
  facebook: "https://facebook.com/rhythmstoryworks",
  youtube: "https://youtube.com/@rhythmstoryworks",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Clients", to: "/clients" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Contact", to: "/contact" },
];

export type ServiceIcon = "PenTool" | "Camera" | "Scissors" | "Rocket" | "Sparkles" | "Mic" | "Clapperboard";

export type Service = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    id: "content-writing",
    index: "01",
    title: "Content Writing",
    tagline: "Every great video starts on the page.",
    description:
      "Concepts, hooks and scripts written for your brand, your audience and the platform, backed by a clear content roadmap.",
    points: [
      "Content strategy and roadmaps",
      "Concept creation",
      "Scripts and hooks for reels",
      "Captions and social copy",
      "Brand voice and messaging",
    ],
    icon: "PenTool",
  },
  {
    id: "shooting",
    index: "02",
    title: "Shooting",
    tagline: "Professional shoots, start to finish.",
    description:
      "Our crew handles the shoot end to end: planning, lighting, camera and direction, on location or in studio.",
    points: [
      "Reels and short-form video",
      "Brand and promotional films",
      "Product and business photography",
      "On-location and studio shoots",
      "Mobile-first framing for social",
    ],
    icon: "Camera",
  },
  {
    id: "editing",
    index: "03",
    title: "Editing",
    tagline: "Post-production that converts.",
    description:
      "High-converting post-production with dynamic visual effects, sound and pacing, built to hold attention from the first second.",
    points: [
      "Reel and short-form editing",
      "Dynamic visual effects and motion",
      "Sound design and music",
      "Colour grading",
      "Pacing tuned for social algorithms",
    ],
    icon: "Scissors",
  },
  {
    id: "posting-boosting",
    index: "04",
    title: "Posting & Boosting",
    tagline: "The right content, in front of the right people.",
    description:
      "Strategic posting, performance tracking and targeted ad boosts to maximise reach and turn views into customers.",
    points: [
      "Content calendars and scheduling",
      "Instagram and Facebook posting",
      "Targeted ad boosts",
      "Performance tracking",
      "Monthly growth reports",
    ],
    icon: "Rocket",
  },
  {
    id: "brand-building",
    index: "05",
    title: "Brand Building",
    tagline: "A brand people remember.",
    description:
      "Brand positioning, identity and a consistent presence across every channel, so your business looks and sounds like itself everywhere.",
    points: [
      "Brand positioning",
      "Logo and visual identity",
      "Creative direction",
      "Consistent social presence",
      "Long-term audience engagement",
    ],
    icon: "Sparkles",
  },
  {
    id: "podcasts",
    index: "06",
    title: "Podcasts",
    tagline: "Your voice, produced properly.",
    description:
      "Podcast and talk-show production with multi-camera setups, studio lighting and clean audio, plus clips cut for reels.",
    points: [
      "Podcast concept and format",
      "Multi-camera video podcasts",
      "Studio lighting and audio",
      "Full episode editing",
      "Short clips for reels and shorts",
    ],
    icon: "Mic",
  },
  {
    id: "production-support",
    index: "07",
    title: "Production Support",
    tagline: "Crew and gear when you need them.",
    description:
      "Extra hands for your own shoots: crew, equipment and on-set support so your production runs smoothly.",
    points: [
      "Camera and lighting crew",
      "Equipment support",
      "On-set coordination",
      "Shoot planning and logistics",
      "Post-production support",
    ],
    icon: "Clapperboard",
  },
];

export const industries = [
  { name: "Restaurants", need: "Food reels, menus and promotions" },
  { name: "Hotels", need: "Property promotions and hospitality videos" },
  { name: "Healthcare", need: "Awareness videos and service promotions" },
  { name: "Retail", need: "Product promotions and offers" },
  { name: "Fashion", need: "Brand reels and product photography" },
  { name: "Education", need: "Institutional promotional videos" },
  { name: "Startups", need: "Brand awareness and digital identity" },
  { name: "Personal Brands", need: "Personal branding and social content" },
  { name: "Events", need: "Event coverage and promotional campaigns" },
];

export const stats = [
  { value: 120, suffix: "+", label: "Brands told" },
  { value: 850, suffix: "+", label: "Reels produced" },
  { value: 40, suffix: "M+", label: "Organic views" },
  { value: 9, suffix: "", label: "Industries served" },
];

export type PortfolioCategory = "Reels" | "Video" | "Photography" | "Brand Building" | "Campaign";

export type PortfolioItem = {
  id: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  seed: string;
  ratio: "portrait" | "landscape" | "square";
  metric?: string;
};

export const portfolio: PortfolioItem[] = [
  { id: "p1", title: "Midnight Biryani Drop", client: "Spice Route Kitchen", category: "Reels", seed: "rs-food-01", ratio: "portrait", metric: "2.4M views" },
  { id: "p2", title: "Monsoon Escape Series", client: "Lakeside Grand Hotel", category: "Video", seed: "rs-hotel-02", ratio: "landscape", metric: "+38% bookings" },
  { id: "p3", title: "Atelier Summer Lookbook", client: "Nura Atelier", category: "Photography", seed: "rs-fashion-03", ratio: "portrait" },
  { id: "p4", title: "Brand System & Launch", client: "Kinetic Fitness", category: "Brand Building", seed: "rs-brand-04", ratio: "square" },
  { id: "p5", title: "Smile Stories", client: "Arogya Dental Care", category: "Reels", seed: "rs-health-05", ratio: "portrait", metric: "+210% enquiries" },
  { id: "p6", title: "Festive Gifting Campaign", client: "Orbit Retail", category: "Campaign", seed: "rs-retail-06", ratio: "landscape", metric: "3.1x ROAS" },
  { id: "p7", title: "Campus Life Film", client: "Horizon International School", category: "Video", seed: "rs-edu-07", ratio: "landscape" },
  { id: "p8", title: "Founder Voice Series", client: "Priya Menon", category: "Reels", seed: "rs-personal-08", ratio: "portrait", metric: "48K followers" },
  { id: "p9", title: "Product Hero Shots", client: "Terra Ceramics", category: "Photography", seed: "rs-product-09", ratio: "square" },
  { id: "p10", title: "Wedding Expo After-Movie", client: "Grand Vows Events", category: "Video", seed: "rs-event-10", ratio: "landscape" },
  { id: "p11", title: "Cafe Morning Rituals", client: "Brew & Bloom", category: "Reels", seed: "rs-cafe-11", ratio: "portrait", metric: "890K views" },
  { id: "p12", title: "Identity Refresh", client: "Nimbus Tech", category: "Brand Building", seed: "rs-startup-12", ratio: "square" },
];

export const clients = [
  { name: "Spice Route Kitchen", industry: "Restaurant" },
  { name: "Lakeside Grand Hotel", industry: "Hospitality" },
  { name: "Arogya Dental Care", industry: "Healthcare" },
  { name: "Orbit Retail", industry: "Retail" },
  { name: "Nura Atelier", industry: "Fashion" },
  { name: "Horizon International School", industry: "Education" },
  { name: "Nimbus Tech", industry: "Startup" },
  { name: "Priya Menon", industry: "Personal Brand" },
  { name: "Grand Vows Events", industry: "Events" },
  { name: "Brew & Bloom", industry: "Cafe" },
  { name: "Kinetic Fitness", industry: "Fitness" },
  { name: "Terra Ceramics", industry: "D2C" },
];

export const testimonials = [
  {
    quote:
      "Our reels went from 2,000 views to over a million in three months. Rhythm understood our food, our kitchen and our customers better than we did.",
    name: "Imran Siddiqui",
    role: "Owner, Spice Route Kitchen",
  },
  {
    quote:
      "They didn't just shoot videos. They built a monsoon campaign with a story arc, and our direct bookings jumped 38% that season.",
    name: "Kavya Reddy",
    role: "GM, Lakeside Grand Hotel",
  },
  {
    quote:
      "Patients now walk in saying they saw us on Instagram. The awareness reels made a clinical service feel warm and human.",
    name: "Dr. Anil Rao",
    role: "Founder, Arogya Dental Care",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  seed: string;
  services: string[];
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "spice-route-kitchen",
    client: "Spice Route Kitchen",
    industry: "Restaurant",
    title: "Turning a neighbourhood biryani house into a city-wide craving",
    summary:
      "A 90-day reels programme that made one restaurant's late-night biryani the most-shared food content in the city.",
    seed: "rs-food-01",
    services: ["Shooting", "Editing", "Posting & Boosting"],
    challenge:
      "Great food, loyal regulars, zero digital presence. The restaurant relied on walk-ins and word of mouth, and weekday evenings were slow.",
    approach: [
      "Built a content pillar system: kitchen process, late-night cravings, chef stories and customer reactions.",
      "Shot three reels a week with a single-take, steam-and-sizzle visual language that became instantly recognisable.",
      "Launched a Midnight Biryani Drop hook: a limited weekday-only dish promoted exclusively through reels.",
      "Ran community engagement daily, replying to every comment and reposting customer content.",
    ],
    results: [
      { value: "2.4M", label: "Views on the top reel" },
      { value: "+64%", label: "Weekday evening footfall" },
      { value: "31K", label: "New followers in 90 days" },
    ],
    quote: {
      text: "Our reels went from 2,000 views to over a million in three months. Rhythm understood our food, our kitchen and our customers better than we did.",
      name: "Imran Siddiqui",
      role: "Owner, Spice Route Kitchen",
    },
  },
  {
    slug: "lakeside-grand-hotel",
    client: "Lakeside Grand Hotel",
    industry: "Hospitality",
    title: "A monsoon campaign that filled rooms in the off-season",
    summary:
      "Cinematic property films and a seasonal campaign that turned the quietest months into the hotel's most-booked.",
    seed: "rs-hotel-02",
    services: ["Shooting", "Content Writing", "Posting & Boosting"],
    challenge:
      "Occupancy dropped sharply every monsoon. The hotel's marketing showed sunny pool shots that felt irrelevant during rainy months.",
    approach: [
      "Reframed the monsoon as the experience: rain on the lake, hot chai on the balcony, slow mornings.",
      "Produced a four-part Monsoon Escape film series plus 20 short-form cutdowns for reels and ads.",
      "Ran geo-targeted campaigns to drive-distance cities with a bundled weekend offer.",
      "Published a weekly content calendar across Instagram and Facebook throughout the season.",
    ],
    results: [
      { value: "+38%", label: "Direct bookings vs. prior monsoon" },
      { value: "1.8M", label: "Campaign reach" },
      { value: "4.2x", label: "Return on ad spend" },
    ],
    quote: {
      text: "They didn't just shoot videos. They built a monsoon campaign with a story arc, and our direct bookings jumped 38% that season.",
      name: "Kavya Reddy",
      role: "GM, Lakeside Grand Hotel",
    },
  },
  {
    slug: "arogya-dental-care",
    client: "Arogya Dental Care",
    industry: "Healthcare",
    title: "Making dental care feel human on Instagram",
    summary: "Awareness reels and patient stories that tripled enquiries for a multi-chair dental clinic.",
    seed: "rs-health-05",
    services: ["Shooting", "Editing", "Brand Building", "Posting & Boosting"],
    challenge:
      "The clinic had excellent doctors but a cold, clinical image online. Potential patients were anxious and chose clinics based on familiarity.",
    approach: [
      "Developed a warmer brand voice and a soft visual identity for social.",
      "Produced Smile Stories: short patient-journey reels and myth-busting explainers with the doctors.",
      "Introduced a weekly Q&A format answering real patient questions from DMs.",
      "Set up WhatsApp click-to-chat on every post to shorten the enquiry path.",
    ],
    results: [
      { value: "+210%", label: "Monthly enquiries" },
      { value: "620K", label: "Reel views in 6 months" },
      { value: "72%", label: "Enquiries citing Instagram" },
    ],
    quote: {
      text: "Patients now walk in saying they saw us on Instagram. The awareness reels made a clinical service feel warm and human.",
      name: "Dr. Anil Rao",
      role: "Founder, Arogya Dental Care",
    },
  },
  {
    slug: "orbit-retail",
    client: "Orbit Retail",
    industry: "Retail",
    title: "A festive gifting campaign with a 3.1x return",
    summary:
      "Concept-led festive campaign across reels, photography and paid promotion for a multi-store retailer.",
    seed: "rs-retail-06",
    services: ["Content Writing", "Shooting", "Posting & Boosting"],
    challenge:
      "Heavy festive competition and discount-driven messaging meant the brand blended into the noise every season.",
    approach: [
      "Created a gifting story concept, Wrapped in Rhythm, focused on the people behind every gift.",
      "Shot a product photography library of 120 hero images and 15 campaign reels.",
      "Rolled out a phased calendar: teaser, launch, offers, last-minute.",
      "Optimised paid campaigns weekly against store-visit and online-order goals.",
    ],
    results: [
      { value: "3.1x", label: "Return on ad spend" },
      { value: "+47%", label: "Festive-season revenue" },
      { value: "2.6M", label: "Impressions" },
    ],
  },
];

export const process = [
  { step: "01", title: "Discover & Plan", text: "We analyse your brand, goals and target audience to map out a clear content strategy." },
  { step: "02", title: "Script & Shoot", text: "Our crew handles end-to-end writing, concept creation and professional shooting." },
  { step: "03", title: "Edit & Polish", text: "High-converting post-production with dynamic visual effects, sound and pacing." },
  { step: "04", title: "Deploy & Scale", text: "Strategic posting, performance tracking and targeted ad boosts to maximise reach." },
];

/** Core strengths, as listed in the brochure. */
export const values = [
  { title: "End-to-End Execution", text: "From raw concept and shooting to final post-production." },
  { title: "Mobile-First Expertise", text: "High-performing content tailored for modern social algorithms." },
  { title: "Data-Driven Growth", text: "Strategic posting, boosting and brand positioning to maximise reach." },
];

/** Placeholder imagery. Swap for real reels, stills and campaign media. */
export const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
