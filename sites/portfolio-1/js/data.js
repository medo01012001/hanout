/* =========================================================
   YOUR WORK — edit this file to add / change projects.

   id:        unique short name, used in the link (project.html?id=...)
   path:      where the work belongs — same names as the folders in "my work"
              e.g. "design/posts/insurance", "videos/reels", "art/paper", "photos"
   featured:  true → shown in the exhibition on the home page
   cover:     main image (e.g. "assets/work/design/coffee-cover.jpg")
   gallery:   more images shown on the project page
   behance:   link to the project on Behance (optional)
   youtube:   YouTube video id (optional) — e.g. "dQw4w9WgXcQ"
   video:     path to an .mp4 file (optional) — e.g. "assets/work/video/reel.mp4"

   Images are stored in assets/work/<project id>/.
   ========================================================= */

const PROJECTS = [
  {
    id: "arz-assurances", title: "Social Media — ARZ Assurances", path: "design/posts/insurance", featured: true,
    year: "2026", client: "ARZ Assurances", role: "Social media visuals", tools: ["Photoshop"],
    description: "A series of social media posts for ARZ Assurances — clear insurance messaging turned into bold, consistent visuals that follow the brand's guidelines from one post to the next.",
    cover: "assets/work/arz-assurances/cover.webp",
    behance: "https://www.behance.net/gallery/253206995/Social-Media-ARZ-Assurances",
    gallery: [
      "assets/work/arz-assurances/01.webp",
      "assets/work/arz-assurances/02.webp",
      "assets/work/arz-assurances/03.webp",
      "assets/work/arz-assurances/04.webp",
      "assets/work/arz-assurances/05.webp",
      "assets/work/arz-assurances/06.webp",
      "assets/work/arz-assurances/07.webp",
      "assets/work/arz-assurances/08.webp",
    ],
  },
  {
    id: "beyond-the-screen", title: "Beyond the Screen — The Power of Gaming Realism", path: "design/photo-manipulation", featured: true,
    year: "2025", client: "Personal artwork", role: "Photo manipulation & compositing", tools: ["Photoshop"],
    description: "How immersive can gaming become? Through photo manipulation, digital compositing and cinematic lighting, a gamer faces the chaos of his own screen — dinosaurs, explosions and soldiers stepping out of the monitor into real life.",
    cover: "assets/work/beyond-the-screen/cover.webp",
    behance: "https://www.behance.net/gallery/236278999/Beyond-the-Screen-The-Power-of-Gaming-Realism",
    gallery: [
      "assets/work/beyond-the-screen/01.webp",
      "assets/work/beyond-the-screen/02.gif",
      "assets/work/beyond-the-screen/03.webp",
      "assets/work/beyond-the-screen/04.webp",
      "assets/work/beyond-the-screen/05.webp",
      "assets/work/beyond-the-screen/06.webp",
      "assets/work/beyond-the-screen/07.webp",
      "assets/work/beyond-the-screen/08.webp",
    ],
  },
  {
    id: "swing-of-nature", title: "Swing of Nature — Product Photo Manipulation", path: "design/photo-manipulation", featured: true,
    year: "2025", client: "Personal artwork", role: "Product photo manipulation", tools: ["Photoshop"],
    description: "Blending product photography with surreal calmness and natural light — a few light and shadow adjustments that take the product to another level.",
    cover: "assets/work/swing-of-nature/cover.webp",
    behance: "https://www.behance.net/gallery/236060089/Swing-of-Nature-Product-Photo-Manipulation",
    gallery: [
      "assets/work/swing-of-nature/01.gif",
      "assets/work/swing-of-nature/02.gif",
      "assets/work/swing-of-nature/03.gif",
      "assets/work/swing-of-nature/04.gif",
      "assets/work/swing-of-nature/05.gif",
    ],
  },
  {
    id: "fire-x-ice", title: "Fire x Ice — Dynamic Basketball Photo Manipulation", path: "design/photo-manipulation", featured: true,
    year: "2025", client: "Personal artwork", role: "Compositing, lighting & color grading", tools: ["Photoshop"],
    description: "Compositing, lighting effects and color grading built around one idea: visual energy. Fire meets ice in a dynamic basketball poster.",
    cover: "assets/work/fire-x-ice/cover.webp",
    behance: "https://www.behance.net/gallery/235984409/Fire-x-Ice-Dynamic-Basketball-Photo-Manipulation",
    gallery: [
      "assets/work/fire-x-ice/01.gif",
      "assets/work/fire-x-ice/02.gif",
      "assets/work/fire-x-ice/03.gif",
      "assets/work/fire-x-ice/04.gif",
      "assets/work/fire-x-ice/05.gif",
    ],
  },
  {
    id: "panda-fighter", title: "Panda Fighter — Character Design & Concept Art", path: "art/digital", featured: true,
    year: "2025", client: "Personal artwork", role: "Character design & digital painting", tools: ["Photoshop"],
    description: "Exploring character design, concept art and digital painting — the full journey of a fighting panda, from the first sketch to the final render.",
    cover: "assets/work/panda-fighter/cover.webp",
    behance: "https://www.behance.net/gallery/235162675/Panda-Fighter-Character-Design-Concept-Art",
    gallery: [
      "assets/work/panda-fighter/01.gif",
      "assets/work/panda-fighter/02.gif",
      "assets/work/panda-fighter/03.gif",
      "assets/work/panda-fighter/04.gif",
      "assets/work/panda-fighter/05.gif",
    ],
  },
  {
    id: "entelegent", title: "Entelegent — Visual Identity", path: "design/logos-and-branding", featured: true,
    year: "2023", client: "Entelegent", role: "Visual identity & social media posts", tools: [],
    description: "Visual identity and social media posts for Entelegent, with a series of close‑ups on the details of the design.",
    cover: "assets/work/entelegent/cover.webp",
    behance: "https://www.behance.net/gallery/171769857/entelegent",
    gallery: [
      "assets/work/entelegent/01.webp",
      "assets/work/entelegent/02.webp",
      "assets/work/entelegent/03.webp",
      "assets/work/entelegent/04.webp",
      "assets/work/entelegent/05.webp",
      "assets/work/entelegent/06.gif",
    ],
  },
];


/* =========================================================
   CATEGORIES — the same tree as the "my work" folder.
   ratio: shape of the work (used for the placeholder blocks)
   ========================================================= */

// colored placeholder blocks while the folders are empty — set to false when your real work is in
const SHOW_PLACEHOLDERS = true;

const INDUSTRIES = [
  ["business", "Business"], ["cars-and-tires", "Cars & Tires"], ["education", "Education"], ["food", "Food"],
  ["forums-and-seminars", "Forums & Seminars"], ["industrial", "Industrial"], ["insurance", "Insurance"],
  ["islamic", "Islamic"], ["marketing", "Marketing"], ["medical", "Medical"],
  ["personal-branding", "Personal Branding"], ["phones", "Phones"],
].map(([id, label]) => ({ id, label }));

const CATEGORIES = [
  {
    id: "design", label: "Graphic Design", hue: 190,
    children: [
      { id: "logos-and-branding", label: "Logos & Branding", ratio: "4/3" },
      { id: "posts", label: "Social Media Posts", ratio: "1/1", children: INDUSTRIES },
      { id: "carousels", label: "Carousels", ratio: "4/5", children: INDUSTRIES },
      { id: "ad-creatives", label: "Ad Creatives", ratio: "4/5" },
      { id: "photo-manipulation", label: "Photo Manipulation", ratio: "4/5" },
      {
        id: "print", label: "Print", ratio: "3/4",
        children: [
          { id: "posters", label: "Posters", ratio: "3/4" },
          { id: "flyers", label: "Flyers", ratio: "3/4" },
          { id: "roll-ups", label: "Roll-ups", ratio: "2/5" },
          { id: "banners", label: "Banners", ratio: "3/1" },
          { id: "books-and-magazines", label: "Books & Magazines", ratio: "3/4" },
          { id: "cups", label: "Cups", ratio: "1/1" },
          { id: "t-shirts", label: "T-shirts", ratio: "1/1" },
          { id: "truck-printing", label: "Truck Printing", ratio: "16/7" },
        ],
      },
      { id: "landing-pages", label: "Landing Pages", ratio: "3/5" },
      { id: "ebooks", label: "Ebooks", ratio: "3/4" },
      { id: "illustrated-stories", label: "Illustrated Stories", ratio: "4/3" },
    ],
  },
  {
    id: "videos", label: "Video", hue: 265,
    children: [
      { id: "reels", label: "Reels", ratio: "9/16" },
      { id: "ad-creatives", label: "Video Ads", ratio: "9/16" },
      { id: "promotions", label: "Promotions", ratio: "16/9" },
      { id: "motion-graphics", label: "Motion Graphics", ratio: "16/9" },
      { id: "intros", label: "Intros", ratio: "16/9" },
      { id: "youtube-videos", label: "YouTube Videos", ratio: "16/9" },
      { id: "animated-films", label: "Animated Films", ratio: "16/9" },
      { id: "podcasts", label: "Podcasts", ratio: "16/9" },
    ],
  },
  {
    id: "art", label: "Art", hue: 330,
    children: [
      { id: "paper", label: "On Paper", ratio: "3/4" },
      { id: "digital", label: "Digital Art", ratio: "4/5" },
    ],
  },
  { id: "photos", label: "Photography", hue: 35, ratio: "3/2" },
];

// "design/posts/insurance" → [designNode, postsNode, insuranceNode]
function categoryChain(path) {
  const chain = [];
  let level = CATEGORIES;
  for (const id of path.split("/")) {
    const node = (level || []).find((n) => n.id === id);
    if (!node) break;
    chain.push(node);
    level = node.children;
  }
  return chain;
}
const categoryLabel = (p) => categoryChain(p.path).slice(0, 2).map((n) => n.label).join(" · ");
const isVideo = (p) => p.path.startsWith("videos");
