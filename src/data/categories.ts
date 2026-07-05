import women from "@/assets/cat-women.jpg";
import men from "@/assets/cat-men.jpg";
import acc from "@/assets/cat-accessories.jpg";
import hero from "@/assets/hero.jpg";

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export const categories: Category[] = [
  { slug: "women", name: "Women", tagline: "Refined essentials", image: women },
  { slug: "men", name: "Men", tagline: "Considered tailoring", image: men },
  { slug: "accessories", name: "Accessories", tagline: "The finishing touch", image: acc },
  { slug: "shoes", name: "Shoes", tagline: "Everyday craftsmanship", image: hero },
];

export const navCategories = [
  { slug: "women", name: "Women" },
  { slug: "men", name: "Men" },
  { slug: "accessories", name: "Accessories" },
  { slug: "shoes", name: "Shoes" },
  { slug: "new-arrivals", name: "New Arrivals" },
  { slug: "sale", name: "Sale" },
];
