export type AccessoryAccent =
  | "sky"
  | "yellow"
  | "coral"
  | "lavender"
  | "sage"
  | "tangerine";

export type AccessoryImage = {
  src: string;
  alt: string;
  label: string;
};

export type AccessorySubcategoryLink = {
  name: string;
  slug: string;
};

export type AccessoryCategory = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  subcategories: AccessorySubcategoryLink[];
  stockStatus: "coming-soon";
  accent: AccessoryAccent;
  image: string;
  imageAlt: string;
};

export type AccessoryProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  features: string[];
  materials: string;
  variants: string;
  status: "coming-soon";
  accent: AccessoryAccent;
  images: AccessoryImage[];
  relatedSlugs: string[];
};

/**
 * FetchBox Pet Accessories categories.
 * Each subcategory links directly to `/accessories/products/[slug]`.
 */
export const accessoryCategories: AccessoryCategory[] = [
  {
    slug: "dog-bedding",
    number: "01",
    name: "Dog Bedding",
    tagline: "Cosy corners for slow afternoon naps.",
    subcategories: [
      { name: "Beds", slug: "dog-beds" },
      { name: "Mats", slug: "dog-mats" },
      { name: "Blankets and cushions", slug: "dog-blankets-cushions" },
    ],
    stockStatus: "coming-soon",
    accent: "lavender",
    image: "/assets/products/accessories/dog-beds/image-01.jpg",
    imageAlt: "FetchBox plush cream and sage bolstered dog bed",
  },
  {
    slug: "walk-essentials",
    number: "02",
    name: "Walk Essentials",
    tagline: "Everyday gear for favourite routes.",
    subcategories: [
      { name: "Collars", slug: "dog-collars" },
      { name: "Leashes", slug: "dog-leashes" },
      { name: "Harnesses", slug: "dog-harnesses" },
    ],
    stockStatus: "coming-soon",
    accent: "sky",
    image: "/assets/products/accessories/dog-collars/image-01.png",
    imageAlt: "FetchBox woven dog collars in olive, burnt orange, and navy with bone ID tags",
  },
  {
    slug: "dog-toys",
    number: "03",
    name: "Dog Toys",
    tagline: "Playtime favourites for every kind of wag.",
    subcategories: [
      { name: "Toys", slug: "dog-toys-collection" },
      { name: "Interactive toys", slug: "interactive-dog-toys" },
      { name: "Chew toys", slug: "dog-chew-toys" },
      { name: "Fetch toys", slug: "dog-fetch-toys" },
      { name: "Plush toys", slug: "dog-plush-toys" },
      { name: "Rope toys", slug: "dog-rope-toys" },
      { name: "Squeaky toys", slug: "dog-squeaky-toys" },
    ],
    stockStatus: "coming-soon",
    accent: "yellow",
    image: "/assets/products/accessories/dog-toys-collection/image-01.jpg",
    imageAlt: "Assortment of FetchBox dog toys including olive braided rope toy, cream plush bone, muted yellow ball, and ridged chew ring",
  },
  {
    slug: "dog-clothing-accessories",
    number: "04",
    name: "Dog Clothing & Accessories",
    tagline: "Thoughtful everyday wear and fit.",
    subcategories: [
      { name: "Muzzles", slug: "dog-muzzles" },
      { name: "Clothing and accessories", slug: "dog-clothing-wear" },
    ],
    stockStatus: "coming-soon",
    accent: "coral",
    image: "/assets/products/accessories/dog-clothing-wear/image-01.png",
    imageAlt: "Golden retriever wearing an olive green FetchBox fleece hoodie outdoors",
  },
  {
    slug: "dog-bowls-dining",
    number: "05",
    name: "Dog Bowls & Dining",
    tagline: "Mealtime essentials built for happy tummies.",
    subcategories: [
      { name: "Bowls", slug: "dog-bowls" },
      { name: "Diners", slug: "dog-diners" },
      { name: "Travel and feeding accessories", slug: "travel-feeding-accessories" },
    ],
    stockStatus: "coming-soon",
    accent: "sage",
    image: "/assets/products/accessories/dog-bowls/image-01.png",
    imageAlt: "FetchBox stainless steel dog bowls in olive green, butter yellow, and cream",
  },
  {
    slug: "dog-travel",
    number: "06",
    name: "Dog Travel",
    tagline: "Safe, calm journeys near and far.",
    subcategories: [
      { name: "Crates and carriers", slug: "dog-crates-carriers" },
      { name: "Travel accessories", slug: "dog-travel-accessories" },
    ],
    stockStatus: "coming-soon",
    accent: "tangerine",
    image: "/assets/products/accessories/dog-crates-carriers/image-01.png",
    imageAlt: "Golden retriever relaxing inside a black FetchBox wire dog crate with cushioned mat",
  },
];

const DOG_BEDS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-beds/image-01.jpg",
    alt: "Cream linen bolstered dog bed with sage-green piping in studio lighting",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-beds/image-02.jpg",
    alt: "Golden-brown dog curled up asleep on a sage and cream bolstered dog bed",
    label: "Lifestyle",
  },
  {
    src: "/assets/products/accessories/dog-beds/image-03.jpg",
    alt: "Close-up of sage-green and cream woven linen dog bed fabric and piping seam",
    label: "Fabric Detail",
  },
  {
    src: "/assets/products/accessories/dog-beds/image-04.jpg",
    alt: "Sage-green bolstered dog bed with cream bouclé cushion and draped throw blanket",
    label: "Room Setup",
  },
];

const DOG_MATS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-mats/image-01.jpg",
    alt: "Flat quilted butter-yellow rectangular dog resting mat with cream bound trim on a studio surface",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-mats/image-02.jpg",
    alt: "Relaxed black-and-tan dog sleeping on the diamond-quilted butter-yellow and cream mat beside a sunlit window",
    label: "Lifestyle",
  },
  {
    src: "/assets/products/accessories/dog-mats/image-03.jpg",
    alt: "Close-up detail of diamond-quilted butter-yellow cotton canvas stitching and cream bound corner trim",
    label: "Fabric Detail",
  },
  {
    src: "/assets/products/accessories/dog-mats/image-04.jpg",
    alt: "Rolled butter-yellow and cream quilted dog mat secured with a cream cotton carry strap and buckle",
    label: "Rolled Travel",
  },
];

const DOG_TOYS_COLLECTION_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-toys-collection/image-01.jpg",
    alt: "Studio assortment of olive braided rope toy, cream bouclé plush bone, muted yellow dimpled rubber ball, and olive ridged chew ring",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-toys-collection/image-02.jpg",
    alt: "Golden retriever resting on a cream woven rug in a sunlit living room with the rope toy, plush bone, and rubber ball",
    label: "Indoor Lifestyle",
  },
  {
    src: "/assets/products/accessories/dog-toys-collection/image-03.jpg",
    alt: "Close-up of braided olive-green cotton rope fibres, cream bouclé plush bone with tonal embroidered paw print, muted yellow dimpled rubber ball, and olive ridged chew ring on light oak wood",
    label: "Product Detail",
  },
  {
    src: "/assets/products/accessories/dog-toys-collection/image-04.jpg",
    alt: "Playful black-and-tan dog carrying the braided olive-green rope toy across a backyard lawn in golden-hour light",
    label: "Backyard Play",
  },
];

const BLANKETS_CUSHIONS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-blankets-cushions/image-01.png",
    alt: "Cream and coral sherpa dog blanket with embroidered paw print and matching cushion",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-blankets-cushions/image-02.png",
    alt: "Small fluffy dog sleeping under the cream and coral paw-print blanket on a sofa",
    label: "Cozy Nap",
  },
  {
    src: "/assets/products/accessories/dog-blankets-cushions/image-03.png",
    alt: "Close-up of plush sherpa blanket texture, coral stitched border, and paw embroidery",
    label: "Texture Detail",
  },
  {
    src: "/assets/products/accessories/dog-blankets-cushions/image-04.png",
    alt: "Happy golden retriever resting on the cream and coral blanket and matching cushion",
    label: "Lifestyle",
  },
];

const COLLARS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-collars/image-01.png",
    alt: "Three stacked FetchBox woven dog collars in olive, burnt orange, and navy with bone ID tags",
    label: "Color Lineup",
  },
  {
    src: "/assets/products/accessories/dog-collars/image-02.png",
    alt: "Golden retriever smiling outdoors wearing the olive green FetchBox collar and bone ID tag",
    label: "On Dog",
  },
  {
    src: "/assets/products/accessories/dog-collars/image-03.png",
    alt: "Close-up feature breakdown of FetchBox collar webbing, safety buckle, D-ring, and padded lining",
    label: "Feature Details",
  },
  {
    src: "/assets/products/accessories/dog-collars/image-04.png",
    alt: "Golden retriever wearing the olive FetchBox collar resting beside a tennis ball and FetchBox box",
    label: "Lifestyle",
  },
];

const LEASHES_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-leashes/image-01.png",
    alt: "Coiled olive green FetchBox woven dog leash with padded handle and metal swivel clip",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-leashes/image-02.png",
    alt: "Golden retriever walking happily outdoors on the olive green FetchBox collar and leash",
    label: "Walk Lifestyle",
  },
  {
    src: "/assets/products/accessories/dog-leashes/image-03.png",
    alt: "Feature close-up of FetchBox leash webbing, padded handle, 360-degree swivel hook, and stitching",
    label: "Feature Details",
  },
  {
    src: "/assets/products/accessories/dog-leashes/image-04.png",
    alt: "Golden retriever resting on grass with olive FetchBox collar, leash, tennis ball, and cotton pouch",
    label: "Outdoor Kit",
  },
];

const HARNESSES_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-harnesses/image-01.png",
    alt: "Olive green FetchBox breathable mesh dog harness with reflective trim and sturdy D-ring",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-harnesses/image-02.png",
    alt: "Golden retriever walking outdoors wearing the olive FetchBox harness and matching leash",
    label: "Walk Lifestyle",
  },
  {
    src: "/assets/products/accessories/dog-harnesses/image-03.png",
    alt: "Feature close-up of breathable mesh, adjustable straps, quick-release buckles, and metal D-ring",
    label: "Feature Details",
  },
  {
    src: "/assets/products/accessories/dog-harnesses/image-04.png",
    alt: "Golden retriever relaxing outdoors in the olive FetchBox comfort harness beside a cotton pouch",
    label: "Comfort Overview",
  },
];

const INTERACTIVE_TOYS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/interactive-dog-toys/image-01.png",
    alt: "Round olive green, cream, and yellow interactive dog puzzle feeder filled with treats",
    label: "Puzzle Feeder",
  },
  {
    src: "/assets/products/accessories/interactive-dog-toys/image-02.png",
    alt: "Golden retriever pawing an olive green treat-dispensing puzzle ball on a cream rug",
    label: "In Use",
  },
  {
    src: "/assets/products/accessories/interactive-dog-toys/image-03.png",
    alt: "Olive green, cream, and yellow fabric snuffle mat enrichment toy with paw print patch",
    label: "Snuffle Mat",
  },
  {
    src: "/assets/products/accessories/interactive-dog-toys/image-04.png",
    alt: "Bone-shaped olive green sliding compartment dog puzzle toy with yellow and cream tabs",
    label: "Slider Puzzle",
  },
];

const CHEW_TOYS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-chew-toys/image-01.png",
    alt: "Assortment of textured dog chew toys including olive, cream, orange bones and wood-style branch",
    label: "Studio Lineup",
  },
  {
    src: "/assets/products/accessories/dog-chew-toys/image-02.png",
    alt: "Beagle lying on a cream rug happily chewing a textured olive green rubber bone",
    label: "Chew Session",
  },
  {
    src: "/assets/products/accessories/dog-chew-toys/image-03.png",
    alt: "Olive green, yellow studded rubber chew rings and braided olive rope ring",
    label: "Chew Rings",
  },
  {
    src: "/assets/products/accessories/dog-chew-toys/image-04.png",
    alt: "Three textured treat-stuffing rubber chew balls in olive green, yellow, and cream",
    label: "Treat Balls",
  },
];

const FETCH_TOYS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-fetch-toys/image-01.png",
    alt: "Fetch toy lineup with orange-blue ball, blue paw-print flying disc, tennis ball, and bumpy ball",
    label: "Studio Lineup",
  },
  {
    src: "/assets/products/accessories/dog-fetch-toys/image-02.png",
    alt: "Energetic border collie leaping mid-air to catch a blue paw-print fetch disc outdoors",
    label: "Disc Catch",
  },
  {
    src: "/assets/products/accessories/dog-fetch-toys/image-03.png",
    alt: "Happy golden retriever running across grass carrying a bright yellow tennis ball",
    label: "Ball Fetch",
  },
  {
    src: "/assets/products/accessories/dog-fetch-toys/image-04.png",
    alt: "Orange ball launcher with olive mesh carry pouch and paw-print fetch balls outdoors",
    label: "Launcher Kit",
  },
];

const PLUSH_TOYS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-plush-toys/image-01.png",
    alt: "FetchBox plush dog toy collection featuring puppy, grey elephant, yellow duck, and orange carrot",
    label: "Collection",
  },
  {
    src: "/assets/products/accessories/dog-plush-toys/image-02.png",
    alt: "Golden retriever resting its chin gently on a soft cream FetchBox plush bunny toy",
    label: "Cuddle Time",
  },
  {
    src: "/assets/products/accessories/dog-plush-toys/image-03.png",
    alt: "Soft orange and cream FetchBox plush fox toy lying on a warm textured rug",
    label: "Fox Plush",
  },
  {
    src: "/assets/products/accessories/dog-plush-toys/image-04.png",
    alt: "Brown FetchBox plush hedgehog tug toy with olive and cream knotted rope ends",
    label: "Hedgehog Tug",
  },
];

const ROPE_TOYS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-rope-toys/image-01.png",
    alt: "Braided FetchBox cotton rope toys including knotted tug bone, multi-colour ball, and olive ring",
    label: "Studio Lineup",
  },
  {
    src: "/assets/products/accessories/dog-rope-toys/image-02.png",
    alt: "Golden retriever chewing on an olive green and cream knotted FetchBox rope toy indoors",
    label: "Indoor Chew",
  },
  {
    src: "/assets/products/accessories/dog-rope-toys/image-03.png",
    alt: "Jack Russell terrier running outdoors carrying a navy and cream FetchBox rope tug toy",
    label: "Outdoor Play",
  },
  {
    src: "/assets/products/accessories/dog-rope-toys/image-04.png",
    alt: "Three braided FetchBox rope toys including double-loop tug, orange-grey ball tug, and yellow-grey ball",
    label: "Rope Trio",
  },
];

const SQUEAKY_TOYS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-squeaky-toys/image-01.png",
    alt: "FetchBox squeaky dog toy trio featuring corduroy yellow duck, blue elephant, and green crocodile",
    label: "Studio Trio",
  },
  {
    src: "/assets/products/accessories/dog-squeaky-toys/image-02.png",
    alt: "Golden retriever biting a yellow corduroy FetchBox squeaky duck toy on a cream rug",
    label: "Indoor Play",
  },
  {
    src: "/assets/products/accessories/dog-squeaky-toys/image-03.png",
    alt: "Beagle trotting across a lawn carrying a textured blue FetchBox squeaky bone toy",
    label: "Outdoor Fun",
  },
  {
    src: "/assets/products/accessories/dog-squeaky-toys/image-04.png",
    alt: "Lavender plush hippo, striped popcorn cup, and orange bumpy bone FetchBox squeaky toys",
    label: "More Shapes",
  },
];

const MUZZLES_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-muzzles/image-01.png",
    alt: "Three FetchBox dog muzzles: black basket muzzle, beige mesh muzzle, and olive padded fabric muzzle",
    label: "Style Lineup",
  },
  {
    src: "/assets/products/accessories/dog-muzzles/image-02.png",
    alt: "Golden retriever wearing a breathable black FetchBox basket muzzle with adjustable straps",
    label: "Basket Fit",
  },
  {
    src: "/assets/products/accessories/dog-muzzles/image-03.png",
    alt: "Beagle wearing a soft olive green FetchBox padded fabric muzzle with adjustable strap",
    label: "Fabric Fit",
  },
  {
    src: "/assets/products/accessories/dog-muzzles/image-04.png",
    alt: "French bulldog wearing a breathable beige FetchBox mesh muzzle with quick-release buckle",
    label: "Mesh Fit",
  },
];

const CLOTHING_WEAR_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-clothing-wear/image-01.png",
    alt: "Golden retriever sitting on grass wearing an olive green FetchBox fleece hoodie",
    label: "Fleece Hoodie",
  },
  {
    src: "/assets/products/accessories/dog-clothing-wear/image-02.png",
    alt: "Beagle standing outdoors wearing a brown and cream plaid FetchBox button-up dog shirt",
    label: "Plaid Shirt",
  },
  {
    src: "/assets/products/accessories/dog-clothing-wear/image-03.png",
    alt: "French bulldog sitting happily wearing a burgundy breathable mesh FetchBox jersey",
    label: "Mesh Jersey",
  },
  {
    src: "/assets/products/accessories/dog-clothing-wear/image-04.png",
    alt: "Flat-lay of FetchBox olive hoodie, plaid shirt, burgundy jersey, plush bone, ball, and rope toy",
    label: "Full Lineup",
  },
];

const BOWLS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-bowls/image-01.png",
    alt: "Three FetchBox stainless steel lined dog bowls in olive green, butter yellow, and warm cream",
    label: "Color Lineup",
  },
  {
    src: "/assets/products/accessories/dog-bowls/image-02.png",
    alt: "Golden retriever eating kibble from an olive green FetchBox stainless steel dog bowl",
    label: "Mealtime",
  },
  {
    src: "/assets/products/accessories/dog-bowls/image-03.png",
    alt: "Elevated olive green double-bowl FetchBox dog feeder with natural wooden legs",
    label: "Double Feeder",
  },
  {
    src: "/assets/products/accessories/dog-bowls/image-04.png",
    alt: "Cream maze-pattern FetchBox slow feeder dog bowl filled with kibble beside a rope toy and ball",
    label: "Slow Feeder",
  },
];

const DINERS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-diners/image-01.png",
    alt: "Olive green and wood-panelled FetchBox elevated double dog diner on a black metal frame",
    label: "Studio View",
  },
  {
    src: "/assets/products/accessories/dog-diners/image-02.png",
    alt: "Golden retriever eating from a cream elevated FetchBox double dog diner with wooden legs",
    label: "Elevated Feed",
  },
  {
    src: "/assets/products/accessories/dog-diners/image-03.png",
    alt: "Height-adjustable matte black FetchBox double stainless steel dog diner stand",
    label: "Adjustable",
  },
  {
    src: "/assets/products/accessories/dog-diners/image-04.png",
    alt: "Olive green FetchBox combo slow-feeder and stainless steel water bowl diner tray",
    label: "Combo Tray",
  },
];

const TRAVEL_FEEDING_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/travel-feeding-accessories/image-01.png",
    alt: "Two collapsible olive green FetchBox silicone travel bowls with carabiner clips and zippered case",
    label: "Bowl Set",
  },
  {
    src: "/assets/products/accessories/travel-feeding-accessories/image-02.png",
    alt: "Golden retriever drinking outdoors from a handheld olive green FetchBox travel water bottle dispenser",
    label: "Water Bottle",
  },
  {
    src: "/assets/products/accessories/travel-feeding-accessories/image-03.png",
    alt: "Stackable cream and olive green FetchBox travel food container filled with kibble beside a collapsible bowl",
    label: "Food Jar",
  },
  {
    src: "/assets/products/accessories/travel-feeding-accessories/image-04.png",
    alt: "Open olive green FetchBox zippered travel kit holding collapsible bowls, leash, and waste-bag dispenser",
    label: "Feeding Kit",
  },
];

const CRATES_CARRIERS_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-crates-carriers/image-01.png",
    alt: "Golden retriever relaxing inside a black wire FetchBox dog crate with grey cushioned mat",
    label: "Wire Crate",
  },
  {
    src: "/assets/products/accessories/dog-crates-carriers/image-02.png",
    alt: "Beagle sitting happily inside a ventilated cream and olive green FetchBox hard-shell travel carrier",
    label: "Hard Carrier",
  },
  {
    src: "/assets/products/accessories/dog-crates-carriers/image-03.png",
    alt: "Small fluffy dog resting inside a soft-sided olive green mesh FetchBox carry bag",
    label: "Soft Carrier",
  },
  {
    src: "/assets/products/accessories/dog-crates-carriers/image-04.png",
    alt: "Corgi smiling inside a foldable olive green and cream mesh FetchBox octagonal playpen outdoors",
    label: "Playpen",
  },
];

const TRAVEL_ACCESSORIES_IMAGES: AccessoryImage[] = [
  {
    src: "/assets/products/accessories/dog-travel-accessories/image-01.png",
    alt: "Golden retriever sitting safely in the back seat on a quilted olive green FetchBox car seat cover",
    label: "Car Seat Cover",
  },
  {
    src: "/assets/products/accessories/dog-travel-accessories/image-02.png",
    alt: "Olive green padded FetchBox car safety harness paired with an adjustable seatbelt tether strap",
    label: "Safety Harness",
  },
  {
    src: "/assets/products/accessories/dog-travel-accessories/image-03.png",
    alt: "Olive green FetchBox travel tote packed with water bottle, rope toy, ball, collapsible bowl, and bag dispenser",
    label: "Travel Bag",
  },
  {
    src: "/assets/products/accessories/dog-travel-accessories/image-04.png",
    alt: "Beagle walking happily outdoors wearing the olive FetchBox travel harness and black leash",
    label: "On the Go",
  },
];

/**
 * Single source of truth for all 20 individual FetchBox accessory products.
 */
export const accessoryProducts: AccessoryProduct[] = [
  {
    slug: "dog-beds",
    name: "Dog Beds",
    categorySlug: "dog-bedding",
    categoryName: "Dog Bedding",
    shortDescription: "Supportive resting beds designed for calm everyday naps.",
    description:
      "FetchBox Dog Beds are planned as comfortable, easy-care resting spots for puppies, adult dogs, and seniors. Final dimensions and fabric specifications will be published ahead of release.",
    features: [
      "Category: Dog Bedding",
      "Status: Coming Soon",
      "Designed for everyday home comfort",
    ],
    materials: "Materials & fabric details awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "lavender",
    images: DOG_BEDS_IMAGES,
    relatedSlugs: ["dog-mats", "dog-blankets-cushions", "dog-crates-carriers", "dog-plush-toys"],
  },
  {
    slug: "dog-mats",
    name: "Dog Mats",
    categorySlug: "dog-bedding",
    categoryName: "Dog Bedding",
    shortDescription: "Lightweight, portable resting mats for home floors and travel.",
    description:
      "FetchBox Dog Mats are planned for easy placement in living rooms, crates, or car seats. Final dimensions and material specifications will be published ahead of release.",
    features: [
      "Category: Dog Bedding",
      "Status: Coming Soon",
      "Easy-to-place resting surface",
    ],
    materials: "Materials & fabric details awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "lavender",
    images: DOG_MATS_IMAGES,
    relatedSlugs: ["dog-beds", "dog-blankets-cushions", "dog-travel-accessories", "dog-crates-carriers"],
  },
  {
    slug: "dog-blankets-cushions",
    name: "Blankets and Cushions",
    categorySlug: "dog-bedding",
    categoryName: "Dog Bedding",
    shortDescription: "Soft blankets and cushions for extra warmth and comfort.",
    description:
      "FetchBox Blankets and Cushions are planned to pair with beds, crates, and sofa corners. Final fabric and sizing details will be published ahead of release.",
    features: [
      "Category: Dog Bedding",
      "Status: Coming Soon",
      "Layerable home comfort",
    ],
    materials: "Materials & fabric details awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "lavender",
    images: BLANKETS_CUSHIONS_IMAGES,
    relatedSlugs: ["dog-beds", "dog-mats", "dog-plush-toys", "dog-clothing-wear"],
  },
  {
    slug: "dog-collars",
    name: "Dog Collars",
    categorySlug: "walk-essentials",
    categoryName: "Walk Essentials",
    shortDescription: "Everyday collars crafted for comfortable daily walks.",
    description:
      "FetchBox Dog Collars are planned for reliable daily wear and clean ID tag attachment. Final hardware, webbing, and sizing details will be published ahead of release.",
    features: [
      "Category: Walk Essentials",
      "Status: Coming Soon",
      "Everyday walk staple",
    ],
    materials: "Materials & hardware details awaiting founder confirmation.",
    variants: "Neck sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "sky",
    images: COLLARS_IMAGES,
    relatedSlugs: ["dog-leashes", "dog-harnesses", "dog-travel-accessories", "dog-clothing-wear"],
  },
  {
    slug: "dog-leashes",
    name: "Dog Leashes",
    categorySlug: "walk-essentials",
    categoryName: "Walk Essentials",
    shortDescription: "Balanced leashes built for relaxed neighbourhood strolls.",
    description:
      "FetchBox Dog Leashes are planned to pair with our collars and harnesses for comfortable handling on daily walks. Final lengths and materials will be published ahead of release.",
    features: [
      "Category: Walk Essentials",
      "Status: Coming Soon",
      "Pairs with collars and harnesses",
    ],
    materials: "Materials & clasp details awaiting founder confirmation.",
    variants: "Lengths awaiting founder confirmation.",
    status: "coming-soon",
    accent: "sky",
    images: LEASHES_IMAGES,
    relatedSlugs: ["dog-collars", "dog-harnesses", "dog-fetch-toys", "dog-travel-accessories"],
  },
  {
    slug: "dog-harnesses",
    name: "Dog Harnesses",
    categorySlug: "walk-essentials",
    categoryName: "Walk Essentials",
    shortDescription: "Supportive walk harnesses designed for even weight distribution.",
    description:
      "FetchBox Dog Harnesses are planned for comfortable, secure outdoor adventures. Final chest/neck sizing and material details will be published ahead of release.",
    features: [
      "Category: Walk Essentials",
      "Status: Coming Soon",
      "Comfort-focused walk fit",
    ],
    materials: "Materials & buckle details awaiting founder confirmation.",
    variants: "Chest sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "sky",
    images: HARNESSES_IMAGES,
    relatedSlugs: ["dog-collars", "dog-leashes", "dog-muzzles", "dog-travel-accessories"],
  },
  {
    slug: "dog-toys-collection",
    name: "Dog Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "Playtime essentials curated for joyful daily enrichment.",
    description:
      "The FetchBox Dog Toys collection brings together interactive, chew, fetch, plush, rope, and squeaky playtime favourites. Final product specs will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Enrichment & daily play",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: DOG_TOYS_COLLECTION_IMAGES,
    relatedSlugs: ["interactive-dog-toys", "dog-chew-toys", "dog-fetch-toys", "dog-plush-toys"],
  },
  {
    slug: "interactive-dog-toys",
    name: "Interactive Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "Engaging toys designed to keep curious minds busy.",
    description:
      "FetchBox Interactive Toys are planned for mental stimulation and treat-time play. Final specifications and materials will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Mental enrichment & play",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: INTERACTIVE_TOYS_IMAGES,
    relatedSlugs: ["dog-chew-toys", "dog-fetch-toys", "dog-plush-toys", "dog-rope-toys"],
  },
  {
    slug: "dog-chew-toys",
    name: "Chew Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "Durable chew toys for satisfying everyday gnawing.",
    description:
      "FetchBox Chew Toys are planned to offer safe, engaging chewing outlets. Final material toughness ratings and sizes will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Built for chew sessions",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: CHEW_TOYS_IMAGES,
    relatedSlugs: ["interactive-dog-toys", "dog-rope-toys", "dog-fetch-toys", "dog-squeaky-toys"],
  },
  {
    slug: "dog-fetch-toys",
    name: "Fetch Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "High-visibility fetch favourites for park and backyard play.",
    description:
      "FetchBox Fetch Toys are planned for energetic outdoor games of fetch. Final materials and sizes will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Outdoor play ready",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: FETCH_TOYS_IMAGES,
    relatedSlugs: ["dog-rope-toys", "dog-chew-toys", "dog-squeaky-toys", "dog-leashes"],
  },
  {
    slug: "dog-plush-toys",
    name: "Plush Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "Soft cuddle-and-carry plush companions for gentle play.",
    description:
      "FetchBox Plush Toys are planned for soft indoor play and naptime cuddles. Final fabric and stitching details will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Soft indoor play",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: PLUSH_TOYS_IMAGES,
    relatedSlugs: ["dog-squeaky-toys", "dog-blankets-cushions", "interactive-dog-toys", "dog-beds"],
  },
  {
    slug: "dog-rope-toys",
    name: "Rope Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "Braided rope toys for tug-of-war and interactive play.",
    description:
      "FetchBox Rope Toys are planned for playful tug sessions between dogs and pet parents. Final rope fibre and size details will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Tug & interactive play",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: ROPE_TOYS_IMAGES,
    relatedSlugs: ["dog-chew-toys", "dog-fetch-toys", "interactive-dog-toys", "dog-squeaky-toys"],
  },
  {
    slug: "dog-squeaky-toys",
    name: "Squeaky Toys",
    categorySlug: "dog-toys",
    categoryName: "Dog Toys",
    shortDescription: "Playful squeaky toys designed to spark instant tail wags.",
    description:
      "FetchBox Squeaky Toys are planned for lively indoor and outdoor play. Final material and size specifications will be published ahead of release.",
    features: [
      "Category: Dog Toys",
      "Status: Coming Soon",
      "Sound-engaged play",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "yellow",
    images: SQUEAKY_TOYS_IMAGES,
    relatedSlugs: ["dog-plush-toys", "dog-fetch-toys", "interactive-dog-toys", "dog-chew-toys"],
  },
  {
    slug: "dog-muzzles",
    name: "Dog Muzzles",
    categorySlug: "dog-clothing-accessories",
    categoryName: "Dog Clothing & Accessories",
    shortDescription: "Breathable, well-fitted muzzles for calm vet visits and travel.",
    description:
      "FetchBox Dog Muzzles are planned with comfort and ventilation in mind for training, grooming, and vet visits. Final sizing charts will be published ahead of release.",
    features: [
      "Category: Dog Clothing & Accessories",
      "Status: Coming Soon",
      "Fit & comfort focused",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "coral",
    images: MUZZLES_IMAGES,
    relatedSlugs: ["dog-clothing-wear", "dog-harnesses", "dog-collars", "dog-travel-accessories"],
  },
  {
    slug: "dog-clothing-wear",
    name: "Clothing and Accessories",
    categorySlug: "dog-clothing-accessories",
    categoryName: "Dog Clothing & Accessories",
    shortDescription: "Comfortable everyday dog apparel and wearables.",
    description:
      "FetchBox Clothing and Accessories are planned for comfortable movement across seasons. Final fabric, care, and sizing details will be published ahead of release.",
    features: [
      "Category: Dog Clothing & Accessories",
      "Status: Coming Soon",
      "Everyday comfort wear",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "coral",
    images: CLOTHING_WEAR_IMAGES,
    relatedSlugs: ["dog-muzzles", "dog-collars", "dog-harnesses", "dog-blankets-cushions"],
  },
  {
    slug: "dog-bowls",
    name: "Dog Bowls",
    categorySlug: "dog-bowls-dining",
    categoryName: "Dog Bowls & Dining",
    shortDescription: "Sturdy, easy-clean bowls for food and fresh water.",
    description:
      "FetchBox Dog Bowls are planned for clean, stable everyday mealtime routines. Final bowl capacities and materials will be published ahead of release.",
    features: [
      "Category: Dog Bowls & Dining",
      "Status: Coming Soon",
      "Everyday food & water",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Capacities awaiting founder confirmation.",
    status: "coming-soon",
    accent: "sage",
    images: BOWLS_IMAGES,
    relatedSlugs: ["dog-diners", "travel-feeding-accessories", "dog-mats", "dog-travel-accessories"],
  },
  {
    slug: "dog-diners",
    name: "Dog Diners",
    categorySlug: "dog-bowls-dining",
    categoryName: "Dog Bowls & Dining",
    shortDescription: "Elevated dining stations designed for comfortable posture.",
    description:
      "FetchBox Dog Diners are planned to keep mealtime tidy and comfortable for dogs of different heights. Final stand materials and heights will be published ahead of release.",
    features: [
      "Category: Dog Bowls & Dining",
      "Status: Coming Soon",
      "Elevated feeding comfort",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Heights awaiting founder confirmation.",
    status: "coming-soon",
    accent: "sage",
    images: DINERS_IMAGES,
    relatedSlugs: ["dog-bowls", "travel-feeding-accessories", "dog-mats", "dog-beds"],
  },
  {
    slug: "travel-feeding-accessories",
    name: "Travel and Feeding Accessories",
    categorySlug: "dog-bowls-dining",
    categoryName: "Dog Bowls & Dining",
    shortDescription: "Portable feeding bowls, scoops, and mealtime helpers on the go.",
    description:
      "FetchBox Travel and Feeding Accessories are planned to make feeding away from home simple and mess-free. Final product details will be published ahead of release.",
    features: [
      "Category: Dog Bowls & Dining",
      "Status: Coming Soon",
      "Portable mealtime convenience",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "sage",
    images: TRAVEL_FEEDING_IMAGES,
    relatedSlugs: ["dog-bowls", "dog-diners", "dog-travel-accessories", "dog-crates-carriers"],
  },
  {
    slug: "dog-crates-carriers",
    name: "Crates and Carriers",
    categorySlug: "dog-travel",
    categoryName: "Dog Travel",
    shortDescription: "Secure, ventilated crates and carriers for calm travel.",
    description:
      "FetchBox Crates and Carriers are planned for safe road trips, vet visits, and home denning. Final dimensions and weight ratings will be published ahead of release.",
    features: [
      "Category: Dog Travel",
      "Status: Coming Soon",
      "Ventilated travel safety",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "tangerine",
    images: CRATES_CARRIERS_IMAGES,
    relatedSlugs: ["dog-travel-accessories", "dog-mats", "travel-feeding-accessories", "dog-beds"],
  },
  {
    slug: "dog-travel-accessories",
    name: "Travel Accessories",
    categorySlug: "dog-travel",
    categoryName: "Dog Travel",
    shortDescription: "Thoughtful travel gear for smooth outings near and far.",
    description:
      "FetchBox Travel Accessories are planned to keep every car ride and weekend trip organized and pet-friendly. Final specifications will be published ahead of release.",
    features: [
      "Category: Dog Travel",
      "Status: Coming Soon",
      "Built for stress-free outings",
    ],
    materials: "Materials awaiting founder confirmation.",
    variants: "Sizes awaiting founder confirmation.",
    status: "coming-soon",
    accent: "tangerine",
    images: TRAVEL_ACCESSORIES_IMAGES,
    relatedSlugs: ["dog-crates-carriers", "travel-feeding-accessories", "dog-leashes", "dog-mats"],
  },
];

export function getAccessoryBySlug(slug: string): AccessoryProduct | undefined {
  return accessoryProducts.find((item) => item.slug === slug);
}

export function getRelatedAccessories(product: AccessoryProduct, count = 4): AccessoryProduct[] {
  const bySlug = product.relatedSlugs
    .map((slug) => getAccessoryBySlug(slug))
    .filter((item): item is AccessoryProduct => Boolean(item && item.slug !== product.slug));

  if (bySlug.length >= count) {
    return bySlug.slice(0, count);
  }

  const remaining = accessoryProducts.filter(
    (item) => item.slug !== product.slug && !bySlug.some((rel) => rel.slug === item.slug),
  );
  return [...bySlug, ...remaining].slice(0, count);
}
