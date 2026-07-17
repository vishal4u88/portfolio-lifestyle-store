export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  emoji: string;
  gradient: string; // tailwind gradient classes
  rating: number;
  description: string;
  badge?: string;
}

export const categories = [
  { slug: "all", label: "All" },
  { slug: "home", label: "Home" },
  { slug: "wellness", label: "Wellness" },
  { slug: "fashion", label: "Fashion" },
  { slug: "tech", label: "Tech" },
  { slug: "outdoor", label: "Outdoor" },
];

export const products: Product[] = [
  {
    id: "aroma-diffuser",
    name: "Aura Aroma Diffuser",
    category: "home",
    price: 49,
    emoji: "🌿",
    gradient: "from-emerald-200 to-teal-100",
    rating: 4.8,
    badge: "Bestseller",
    description:
      "A whisper-quiet ultrasonic diffuser with ambient lighting and an 8-hour run time. Transform any room into a calm retreat.",
  },
  {
    id: "linen-throw",
    name: "Stonewashed Linen Throw",
    category: "home",
    price: 79,
    emoji: "🛋️",
    gradient: "from-amber-200 to-orange-100",
    rating: 4.7,
    description:
      "Breathable French flax linen with a relaxed stonewashed finish. Cosy, durable, and gets softer with every wash.",
  },
  {
    id: "wellness-set",
    name: "Daily Wellness Kit",
    category: "wellness",
    price: 64,
    emoji: "🧘",
    gradient: "from-rose-200 to-pink-100",
    rating: 4.9,
    badge: "New",
    description:
      "A mindful starter set: ceramic mug, herbal blends, and a guided journal to build a calmer daily ritual.",
  },
  {
    id: "yoga-mat",
    name: "Cloud Grip Yoga Mat",
    category: "wellness",
    price: 58,
    emoji: "🧘‍♀️",
    gradient: "from-violet-200 to-purple-100",
    rating: 4.6,
    description:
      "Non-slip natural rubber with extra cushioning for joint-friendly practice at home or in studio.",
  },
  {
    id: "wool-coat",
    name: "Atlas Wool Coat",
    category: "fashion",
    price: 189,
    emoji: "🧥",
    gradient: "from-stone-300 to-stone-200",
    rating: 4.8,
    description:
      "A timeless tailored wool-blend coat with a relaxed silhouette — the layer you'll reach for all season.",
  },
  {
    id: "leather-tote",
    name: "Marlow Leather Tote",
    category: "fashion",
    price: 129,
    emoji: "👜",
    gradient: "from-amber-300 to-yellow-100",
    rating: 4.7,
    badge: "Bestseller",
    description:
      "Full-grain vegetable-tanned leather that ages beautifully. Roomy enough for laptop, book and market runs.",
  },
  {
    id: "smart-speaker",
    name: "Halo Smart Speaker",
    category: "tech",
    price: 99,
    emoji: "🔊",
    gradient: "from-sky-200 to-blue-100",
    rating: 4.5,
    description:
      "Room-filling sound with intuitive voice control and a warm wood finish that suits any shelf.",
  },
  {
    id: "desk-lamp",
    name: "Lumen Desk Lamp",
    category: "tech",
    price: 72,
    emoji: "💡",
    gradient: "from-yellow-200 to-amber-100",
    rating: 4.6,
    description:
      "Adaptive brightness and colour temperature that follows your day — gentle in the morning, focused by night.",
  },
  {
    id: "trail-bottle",
    name: "Summit Insulated Bottle",
    category: "outdoor",
    price: 39,
    emoji: "🍶",
    gradient: "from-teal-200 to-cyan-100",
    rating: 4.8,
    description:
      "Keeps drinks cold 24h / hot 12h. Lightweight, leak-proof, and built for the long trail.",
  },
  {
    id: "camp-chair",
    name: "Drift Camp Chair",
    category: "outdoor",
    price: 85,
    emoji: "🪑",
    gradient: "from-lime-200 to-green-100",
    rating: 4.4,
    description:
      "A feather-light folding chair with a supportive frame — comfort that packs down to the size of a loaf.",
  },
  {
    id: "ceramic-set",
    name: "Mistral Ceramic Set",
    category: "home",
    price: 54,
    emoji: "🍽️",
    gradient: "from-rose-200 to-rose-100",
    rating: 4.7,
    description:
      "Hand-glazed plates and bowls in earthy tones. Microwave and dishwasher safe, made to be used daily.",
  },
  {
    id: "cashmere-scarf",
    name: "Whisper Cashmere Scarf",
    category: "fashion",
    price: 95,
    emoji: "🧣",
    gradient: "from-pink-200 to-rose-100",
    rating: 4.9,
    badge: "New",
    description:
      "Feather-light 100% cashmere in a versatile neutral. The quiet luxury your wardrobe has been missing.",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
