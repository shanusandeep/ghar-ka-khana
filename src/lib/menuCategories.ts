export interface MenuCategory {
  /** Category name exactly as stored in the database */
  name: string;
  label: string;
  short: string;
  hindi: string;
  description: string;
  route: string;
  /** Tailwind classes. Written out in full so they survive purging. */
  surface: string;
  accentText: string;
  /** Dish shown in the home page hero */
  hero: { name: string; image: string };
  /** Dish shown on the category tile and page header */
  tile: { name: string; image: string };
}

const dish = (name: string, file: string) => ({ name, image: `/images/dishes/${file}.webp` });

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    name: "Starter Items",
    label: "Starters",
    short: "Starters",
    hindi: "नाश्ता",
    description: "Delicious appetizers to start your meal",
    route: "/starter-items",
    surface: "bg-neel text-white",
    accentText: "text-neel",
    hero: dish("Aloo chaat", "aloo-chat"),
    tile: dish("Chicken momos", "chicken-momos"),
  },
  {
    name: "Main Course",
    label: "Main course",
    short: "Mains",
    hindi: "मुख्य भोजन",
    description: "Hearty main dishes with authentic flavors",
    route: "/main-course",
    surface: "bg-haldi text-ink",
    accentText: "text-ink",
    hero: dish("Butter chicken", "butter-chicken"),
    tile: dish("Palak paneer", "palak-paneer"),
  },
  {
    name: "Breads",
    label: "Breads",
    short: "Breads",
    hindi: "रोटी",
    description: "Freshly made traditional breads",
    route: "/breads",
    surface: "bg-mirch text-white",
    accentText: "text-mirch",
    hero: dish("Paneer paratha", "paneer-paratha"),
    tile: dish("Roti", "roti"),
  },
  {
    name: "Rice",
    label: "Rice",
    short: "Rice",
    hindi: "चावल",
    description: "Fragrant rice dishes and biryanis",
    route: "/rice",
    surface: "bg-pudina text-white",
    accentText: "text-pudina",
    hero: dish("Veg biryani", "veg-biryani"),
    tile: dish("Navratan pulav", "navratan-pulav"),
  },
  {
    name: "Dessert",
    label: "Dessert",
    short: "Dessert",
    hindi: "मिठाई",
    description: "Sweet treats to end your meal perfectly",
    route: "/dessert",
    surface: "bg-rani text-white",
    accentText: "text-rani",
    hero: dish("Gulab jamun", "gulab-jamun"),
    tile: dish("Rasmalai", "rasmalai"),
  },
];

export const findCategory = (name: string) =>
  MENU_CATEGORIES.find((c) => c.name.toLowerCase() === name.toLowerCase());
