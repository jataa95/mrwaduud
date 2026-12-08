/**
 * Everything editable on the site lives here.
 * Images: /public/art/{slug}-{640|1280|2000}.webp  ·  Videos: /public/video/{slug}.mp4 (+ .webp poster)
 */

export const site = {
  name: "MrWaduud",
  role: "Painter & muralist",
  city: "Lagos, Nigeria",
  url: "https://mrwaduud.com", // TODO: final domain
  email: "hello@mrwaduud.com", // TODO: confirm
  whatsapp: "", // e.g. "2348012345678" — adds a WhatsApp button when set
  instagram: "https://instagram.com/mrwaduud",
  quote: "Do not deny your gifts the freedom to enchant others.",
  tedLine: "Art has the power to make abstract issues tangible.",
};

export const socials = [{ label: "Instagram", href: site.instagram, handle: "@mrwaduud" }];

export type Art = {
  slug: string;
  title: string;
  meta?: string;
  note?: string;
  /** width / height of the image file */
  ratio: number;
  alt: string;
};

/** The Discerning — three round canvases: eye, ear, mouth. */
export const discerning = {
  title: "The Discerning",
  meta: "Acrylic on round canvas",
  lines: ["Choose what you listen to.", "Choose what you focus on.", "Choose what you share."],
  pieces: [
    { slug: "discerning-eye", label: "Focus", ratio: 1, alt: "MrWaduud holding a round canvas of an eye painted in blue, red and white" },
    { slug: "discerning-ear", label: "Listen", ratio: 1, alt: "A round canvas of an ear with gold earrings in red, orange and teal" },
    { slug: "discerning-lips", label: "Share", ratio: 1, alt: "A round canvas of red lips on a blue background" },
  ],
};

export const works: Art[] = [
  { slug: "camo-portrait", title: "Untitled (Camo)", meta: "Acrylic on canvas", ratio: 0.75, alt: "Portrait of a man in a zebra-striped hood and yellow glasses against blue camouflage" },
  { slug: "blue-portrait", title: "Untitled (Blue)", meta: "Acrylic on canvas", ratio: 0.8, alt: "A viewer in headphones sits before a large blue portrait framed by red petals" },
  { slug: "lagos-print", title: "Lagos", meta: "Limited print", ratio: 0.8, alt: "Framed black-and-white line drawing of Lagos with yellow accents" },
  { slug: "camo-home", title: "Untitled (Camo), in situ", meta: "Private collection", ratio: 0.75, alt: "The camo portrait hanging in a home beside a kitchen counter" },
  { slug: "gallery-three", title: "Three portraits", meta: "Exhibition view", ratio: 0.8, alt: "Gallery corridor with three bold pop portraits on yellow and white walls" },
  { slug: "camo-bedroom", title: "Untitled (Camo), in situ", meta: "Private collection", ratio: 0.75, alt: "The camo portrait hanging above a bed in a bright bedroom" },
];

export const statements = [
  {
    title: "A Quiet Place to Fall Apart: The Hood",
    meta: "3 × 4 ft · Acrylic on canvas",
    excerpt:
      "The hood in this piece carries a complicated identity. It is both the top we all wear and a geography we all know… But what happens to the person underneath all that toughness? The opportunity to fall apart becomes a privilege.",
    close:
      "We often see a demographic, a neighbourhood or a stereotype before we see an individual. This portrait is to give that man his own emotional territory.",
  },
  {
    title: "Untitled #9",
    meta: "From the series Stolen Playgrounds",
    excerpt:
      "“Why do you have your walls up?” These are questions we ask women so easily, but rarely do we ask what made them build those walls in the first place. Look closely at her. She folds her hands around herself, almost like a shield.",
    close:
      "Perhaps, before we judge someone’s defense mechanisms, we should ask what they have had to defend themselves against. A quiet reference to an earlier work, Blame Is Not A Strategy.",
  },
];

export const murals: Art[] = [
  { slug: "mural-mother-child", title: "Mother & Child", meta: "Ground mural", ratio: 0.8, alt: "Drone view of a huge black-and-white ground mural of a mother and child, with the artist lying on it for scale" },
  { slug: "mural-sneakers", title: "Jordan 1s", meta: "Ground mural", ratio: 0.8, alt: "Drone view of a giant ground mural of two black-and-white sneakers with the artist lying between them" },
  { slug: "street-portrait", title: "Street portrait", meta: "Acrylic on concrete", ratio: 0.8, alt: "Black-and-white portrait of a young boy painted on a weathered concrete pillar" },
];

export const process = [
  { slug: "process-ad-wall", title: "Brand wall", meta: "Commission" },
  { slug: "process-pink-wall", title: "Pink wall", meta: "Interior mural" },
  { slug: "process-headwrap", title: "Headwrap", meta: "Acrylic on canvas" },
  { slug: "process-portrait", title: "Portrait in colour", meta: "Acrylic on canvas" },
  { slug: "process-teal", title: "Teal figure", meta: "Acrylic on canvas" },
];

export const exhibitions = [
  { slug: "stories-inside-me", title: "Stories Inside Me", meta: "Solo exhibition", ratio: 0.8, alt: "The artist in a green gallery titled Stories Inside Me" },
  { slug: "gallery-quote", title: "Do not deny your gifts", meta: "Exhibition", ratio: 0.8, alt: "A visitor in a red cap studies red and black paintings under the artist’s wall quote" },
  { slug: "group-show", title: "Group show", meta: "Exhibition", ratio: 0.8, alt: "Four artists seated in a gallery hung with framed portraits" },
];

export const talk = {
  title: "TEDx",
  lines: ["Art has the power to make abstract issues tangible.", "What must be done?"],
  photo: { slug: "tedx", ratio: 0.8, alt: "MrWaduud speaking on the TEDx stage in a black kaftan and coral beads" },
};

export const commissions = [
  { title: "Original canvases", text: "Acquire an existing piece or commission a portrait or series for your space." },
  { title: "Murals", text: "Interior and exterior walls for homes, gyms, offices, restaurants and brands." },
  { title: "Limited prints", text: "Small, numbered print runs. Ask to be told when the next drop opens." },
  { title: "Talks & collaborations", text: "Speaking, live painting and brand collaborations." },
];
