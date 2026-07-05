import hero from "@/assets/hero.jpg";
import men from "@/assets/cat-men.jpg";
import women from "@/assets/cat-women.jpg";
import acc from "@/assets/cat-accessories.jpg";

export type Product = {
  id: string;
  title: string;
  slug: string;
  brand: string;
  category: string;
  subCategory: string;
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  features: string[];
  material: string;
  stock: number;
  images: string[];
  thumbnail: string;
  isTrending?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  createdAt: string;
};

const imgs = [hero, women, men, acc];

const pick = (i: number) => imgs[i % imgs.length];

const brands = ["Maison Aro", "Nord & Co", "Atelier 12", "Kōra", "Everline"];
const baseSizes = ["XS", "S", "M", "L", "XL"];
const shoeSizes = ["7", "8", "9", "10", "11", "12"];

const palette = [
  { name: "Ivory", hex: "#f4ece2" },
  { name: "Camel", hex: "#c9a875" },
  { name: "Ink", hex: "#1a1a1a" },
  { name: "Clay", hex: "#a4632a" },
  { name: "Sand", hex: "#e8dcc7" },
  { name: "Charcoal", hex: "#3a3a3a" },
];

type Seed = {
  title: string;
  category: string;
  sub: string;
  price: number;
  discount?: number;
  tags?: Partial<Pick<Product, "isTrending" | "isFeatured" | "isBestSeller" | "isNewArrival">>;
  material?: string;
};

const seeds: Seed[] = [
  { title: "Oversized Cashmere Coat", category: "women", sub: "outerwear", price: 480, discount: 384, tags: { isFeatured: true, isTrending: true }, material: "100% Cashmere" },
  { title: "Silk Slip Dress", category: "women", sub: "dresses", price: 220, tags: { isBestSeller: true, isFeatured: true }, material: "Mulberry Silk" },
  { title: "Wide-Leg Wool Trouser", category: "women", sub: "trousers", price: 165, tags: { isNewArrival: true } },
  { title: "Merino Crewneck Knit", category: "women", sub: "knitwear", price: 140, discount: 112, tags: { isBestSeller: true }, material: "Merino Wool" },
  { title: "Poplin Shirt Dress", category: "women", sub: "dresses", price: 175, tags: { isNewArrival: true } },
  { title: "Linen Blazer", category: "women", sub: "outerwear", price: 260, tags: { isTrending: true }, material: "Belgian Linen" },
  { title: "High-Rise Denim", category: "women", sub: "denim", price: 130 },
  { title: "Ribbed Turtleneck", category: "women", sub: "knitwear", price: 95, discount: 76 },

  { title: "Tailored Overcoat", category: "men", sub: "outerwear", price: 520, discount: 416, tags: { isFeatured: true, isBestSeller: true }, material: "Virgin Wool" },
  { title: "Oxford Cotton Shirt", category: "men", sub: "shirts", price: 110, tags: { isBestSeller: true } },
  { title: "Pleated Chino", category: "men", sub: "trousers", price: 140, tags: { isNewArrival: true } },
  { title: "Cashmere V-Neck", category: "men", sub: "knitwear", price: 180, discount: 144, material: "100% Cashmere" },
  { title: "Selvedge Denim", category: "men", sub: "denim", price: 195, tags: { isTrending: true } },
  { title: "Suede Bomber", category: "men", sub: "outerwear", price: 640, tags: { isFeatured: true }, material: "Italian Suede" },
  { title: "Linen Camp Shirt", category: "men", sub: "shirts", price: 95 },
  { title: "Merino Half-Zip", category: "men", sub: "knitwear", price: 155, tags: { isNewArrival: true } },

  { title: "Leather Belt", category: "accessories", sub: "belts", price: 85, tags: { isBestSeller: true }, material: "Full-Grain Leather" },
  { title: "Wool Scarf", category: "accessories", sub: "scarves", price: 65, discount: 52 },
  { title: "Acetate Sunglasses", category: "accessories", sub: "eyewear", price: 145, tags: { isTrending: true, isFeatured: true } },
  { title: "Structured Tote", category: "accessories", sub: "bags", price: 290, tags: { isNewArrival: true, isFeatured: true } },

  { title: "Minimal Leather Sneaker", category: "shoes", sub: "sneakers", price: 210, tags: { isBestSeller: true, isFeatured: true } },
  { title: "Chelsea Boot", category: "shoes", sub: "boots", price: 285, discount: 228 },
  { title: "Loafer in Suede", category: "shoes", sub: "loafers", price: 245, tags: { isTrending: true } },
  { title: "Runner in Off-White", category: "shoes", sub: "sneakers", price: 175, tags: { isNewArrival: true } },
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const products: Product[] = seeds.map((s, i) => {
  const discountPrice = s.discount;
  const discountPercentage = discountPrice
    ? Math.round(((s.price - discountPrice) / s.price) * 100)
    : undefined;
  const sizes = s.category === "shoes" ? shoeSizes : baseSizes;
  const colors = [palette[i % palette.length], palette[(i + 2) % palette.length], palette[(i + 4) % palette.length]];
  const image = pick(i + (s.category === "men" ? 2 : s.category === "accessories" ? 3 : s.category === "shoes" ? 3 : 0));
  const image2 = pick(i + 1);
  return {
    id: `p-${i + 1}`,
    title: s.title,
    slug: `${slugify(s.title)}-${i + 1}`,
    brand: brands[i % brands.length],
    category: s.category,
    subCategory: s.sub,
    price: s.price,
    discountPrice,
    discountPercentage,
    rating: 4 + ((i % 10) / 10),
    reviews: 12 + ((i * 7) % 400),
    sizes,
    colors,
    description:
      "Cut from considered fabrics and finished by hand, this piece is designed to sit at the heart of a refined, seasonless wardrobe. A quiet silhouette with an emphasis on drape, weight, and proportion.",
    features: [
      "Handcrafted in small batches",
      "Premium natural fibres",
      "Reinforced seams and interior finishing",
      "Ships in recycled packaging",
    ],
    material: s.material ?? "Premium blend",
    stock: 3 + ((i * 11) % 30),
    images: [image, image2, pick(i + 2)],
    thumbnail: image,
    ...s.tags,
    createdAt: new Date(2025, (i % 12), 1 + (i % 27)).toISOString(),
  };
});

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const relatedProducts = (p: Product, n = 4) =>
  products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, n);
