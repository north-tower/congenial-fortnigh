export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  notes: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  description?: string;
  sizes?: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Midnight Rose",
    brand: "Essence Royale",
    price: 285,
    originalPrice: 320,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 1247,
    notes: ["Rose", "Vanilla", "Musk", "Amber"],
    isNew: true,
    description: "A sophisticated blend of midnight roses and warm vanilla, creating an enchanting fragrance that captivates the senses.",
    sizes: ["50ml", "100ml"]
  },
  {
    id: "2",
    name: "Golden Amber",
    brand: "Luxury Scents",
    price: 320,
    image: "https://images.unsplash.com/photo-1592945403244-b3faa5c7d0f3?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 892,
    notes: ["Amber", "Sandalwood", "Bergamot", "Jasmine"],
    isBestseller: true,
    description: "A luxurious composition of golden amber and precious sandalwood, exuding warmth and sophistication.",
    sizes: ["50ml", "100ml", "200ml"]
  },
  {
    id: "3",
    name: "Ocean Breeze",
    brand: "Marine Fragrances",
    price: 195,
    originalPrice: 240,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 567,
    notes: ["Sea Salt", "Driftwood", "Coconut", "Lime"],
    description: "A refreshing oceanic scent that captures the essence of coastal breezes and tropical shores.",
    sizes: ["50ml", "100ml"]
  },
  {
    id: "4",
    name: "Velvet Orchid",
    brand: "Essence Royale",
    price: 350,
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 734,
    notes: ["Orchid", "Cashmere", "Patchouli", "Vanilla"],
    isNew: true,
    description: "An elegant blend of rare orchids and soft cashmere, creating a velvety smooth fragrance experience.",
    sizes: ["50ml", "100ml"]
  },
  {
    id: "5",
    name: "Desert Spice",
    brand: "Oriental Scents",
    price: 275,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901354?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 423,
    notes: ["Saffron", "Cardamom", "Oud", "Rose"],
    description: "A warm and exotic blend inspired by ancient spice routes and desert landscapes.",
    sizes: ["50ml", "100ml"]
  },
  {
    id: "6",
    name: "Silk Garden",
    brand: "Luxury Scents",
    price: 290,
    originalPrice: 340,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 956,
    notes: ["Peony", "Silk", "White Tea", "Musk"],
    isBestseller: true,
    description: "A delicate floral composition that evokes the serenity of a blooming silk garden.",
    sizes: ["50ml", "100ml", "200ml"]
  }
];

