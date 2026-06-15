export type Product = {
  name: string;
  slug: string;
  description: string;
  tags: string[];
  image: string;
};

export const products: Product[] = [
  {
    name: "Roller Blinds",
    slug: "roller-blinds",
    description: "Clean, scalable roller systems for residential, commercial, hospitality, and multi-family programs.",
    tags: ["Solar", "Blackout", "Project"],
    image: "/images/product-roller.svg",
  },
  {
    name: "Zebra Blinds",
    slug: "zebra-blinds",
    description: "Dual-layer light control with a refined finish for modern interiors and dealer catalogs.",
    tags: ["Day-night", "Decorative", "Retail"],
    image: "/images/product-zebra.svg",
  },
  {
    name: "Cellular Shades",
    slug: "cellular-shades",
    description: "Honeycomb shade programs designed for insulation, comfort, and soft architectural texture.",
    tags: ["Energy", "Soft light", "Residential"],
    image: "/images/product-cellular.svg",
  },
  {
    name: "Roman Shades",
    slug: "roman-shades",
    description: "Fabric-forward shade categories for designers and premium residential specifications.",
    tags: ["Fabric", "Designer", "Custom"],
    image: "/images/product-roman.svg",
  },
  {
    name: "Wood Blinds",
    slug: "wood-blinds",
    description: "Natural slat programs for warm interiors, classic projects, and elevated dealer offerings.",
    tags: ["Natural", "Premium", "Slats"],
    image: "/images/product-wood.svg",
  },
  {
    name: "Faux Wood Blinds",
    slug: "faux-wood-blinds",
    description: "Durable faux wood options built for moisture resistance, value, and consistent finishing.",
    tags: ["Durable", "Moisture", "Value"],
    image: "/images/product-faux-wood.svg",
  },
  {
    name: "Aluminum Blinds",
    slug: "aluminum-blinds",
    description: "Lightweight venetian systems for practical commercial, rental, and specification-driven projects.",
    tags: ["Commercial", "Lightweight", "Precise"],
    image: "/images/product-aluminum.svg",
  },
  {
    name: "Shutters",
    slug: "shutters",
    description: "Structured shutter programs for architectural presence, durable control, and premium interiors.",
    tags: ["Architectural", "Durable", "Premium"],
    image: "/images/product-shutters.svg",
  },
  {
    name: "Motorized Blinds",
    slug: "motorized-blinds",
    description: "Motor-ready blind and shade programs prepared for smart home and commercial automation needs.",
    tags: ["Motorized", "Smart", "Automation"],
    image: "/images/product-motorized.svg",
  },
  {
    name: "Curtains",
    slug: "curtains",
    description: "Soft window furnishing programs that can complement blind and shade packages for projects.",
    tags: ["Soft goods", "Hospitality", "Decor"],
    image: "/images/product-curtains.svg",
  },
];
