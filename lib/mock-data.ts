import type { Product, ProductVariant } from "@/types/product"

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Elegant Kebaya Set - Emerald",
    description:
      "Stunning emerald kebaya with intricate embroidery. Perfect for weddings and special occasions. Hijab-friendly design with matching inner.",
    brand: "Ratu Kebaya",
    price: 250000,
    originalPrice: 350000,
    discountPercentage: 29,
    images: ["/image-hijab-2.jpeg", "/image-hijab-5.jpeg"],
    variants: [
      { id: "v1-1", size: "S", color: "Emerald Green", colorHex: "#50C878", stock: 2, isAvailable: true },
      { id: "v1-2", size: "M", color: "Emerald Green", colorHex: "#50C878", stock: 3, isAvailable: true },
      { id: "v1-3", size: "L", color: "Emerald Green", colorHex: "#50C878", stock: 0, isAvailable: false },
      { id: "v1-4", size: "XL", color: "Emerald Green", colorHex: "#50C878", stock: 1, isAvailable: true },
      { id: "v1-5", size: "S", color: "Gold", colorHex: "#FFD700", stock: 1, isAvailable: true },
      { id: "v1-6", size: "M", color: "Gold", colorHex: "#FFD700", stock: 2, isAvailable: true },
      { id: "v1-7", size: "L", color: "Gold", colorHex: "#FFD700", stock: 1, isAvailable: true },
      { id: "v1-8", size: "XL", color: "Gold", colorHex: "#FFD700", stock: 0, isAvailable: false },
    ],
    type: "Kebaya",
    inner: "Hijab",
    isAvailable: true,
    totalStock: 10,
    rentalPeriods: [
      {
        id: "r1",
        variantId: "v1-2", // M, Emerald Green
        startDate: "2025-11-05",
        endDate: "2025-11-07",
        renterId: "user1",
        renterName: "Sarah Abdullah",
        status: "active",
      },
    ],
    createdAt: "2025-10-15T08:00:00Z",
  },
  {
    id: "2",
    name: "Modern Cheongsam - Burgundy",
    description:
      "Contemporary cheongsam with modern twist. Features elegant burgundy color with gold accents. Suitable for formal events.",
    brand: "Anggun Collection",
    price: 180000,
    images: ["/image-hijab-4.webp", "/image-hijab-7.jpeg"],
    variants: [
      { id: "v2-1", size: "S", color: "Burgundy", colorHex: "#800020", stock: 2, isAvailable: true },
      { id: "v2-2", size: "M", color: "Burgundy", colorHex: "#800020", stock: 3, isAvailable: true },
      { id: "v2-3", size: "L", color: "Burgundy", colorHex: "#800020", stock: 2, isAvailable: true },
      { id: "v2-4", size: "S", color: "Navy Blue", colorHex: "#000080", stock: 1, isAvailable: true },
      { id: "v2-5", size: "M", color: "Navy Blue", colorHex: "#000080", stock: 2, isAvailable: true },
      { id: "v2-6", size: "L", color: "Navy Blue", colorHex: "#000080", stock: 1, isAvailable: true },
    ],
    type: "Cheongsam",
    inner: "Non-Hijab",
    isAvailable: true,
    totalStock: 11,
    rentalPeriods: [],
    createdAt: "2025-10-20T10:30:00Z",
  },
  {
    id: "3",
    name: "Maternity Kaftan - Dusty Pink",
    description:
      "Comfortable and elegant maternity kaftan. Bumil-friendly design with loose fit. Perfect for baby shower or casual events.",
    brand: "Mama Style",
    price: 150000,
    originalPrice: 200000,
    discountPercentage: 25,
    images: ["/image-hijab-5.jpeg", "/image-hijab-8.jpeg"],
    variants: [
      { id: "v3-1", size: "M", color: "Dusty Pink", colorHex: "#DCAE96", stock: 2, isAvailable: true },
      { id: "v3-2", size: "L", color: "Dusty Pink", colorHex: "#DCAE96", stock: 2, isAvailable: true },
      { id: "v3-3", size: "XL", color: "Dusty Pink", colorHex: "#DCAE96", stock: 3, isAvailable: true },
      { id: "v3-4", size: "M", color: "Mint Green", colorHex: "#98FF98", stock: 1, isAvailable: true },
      { id: "v3-5", size: "L", color: "Mint Green", colorHex: "#98FF98", stock: 2, isAvailable: true },
      { id: "v3-6", size: "XL", color: "Mint Green", colorHex: "#98FF98", stock: 1, isAvailable: true },
      { id: "v3-7", size: "M", color: "Lavender", colorHex: "#E6E6FA", stock: 1, isAvailable: true },
      { id: "v3-8", size: "L", color: "Lavender", colorHex: "#E6E6FA", stock: 1, isAvailable: true },
      { id: "v3-9", size: "XL", color: "Lavender", colorHex: "#E6E6FA", stock: 2, isAvailable: true },
    ],
    type: "Bumil Friendly",
    inner: "Hijab",
    isAvailable: true,
    totalStock: 15,
    rentalPeriods: [],
    createdAt: "2025-10-18T14:20:00Z",
  },
  {
    id: "4",
    name: "Nursing-Friendly Dress - Navy",
    description:
      "Stylish busui-friendly dress with hidden zippers. Easy access for breastfeeding moms. Comes with matching hijab.",
    brand: "Mama Style",
    price: 175000,
    images: ["/image-hijab-7.jpeg", "/image-hijab10.jpg"],
    variants: [
      { id: "v4-1", size: "S", color: "Navy Blue", colorHex: "#000080", stock: 2, isAvailable: true },
      { id: "v4-2", size: "M", color: "Navy Blue", colorHex: "#000080", stock: 1, isAvailable: true },
      { id: "v4-3", size: "L", color: "Navy Blue", colorHex: "#000080", stock: 0, isAvailable: false },
      { id: "v4-4", size: "XL", color: "Navy Blue", colorHex: "#000080", stock: 2, isAvailable: true },
      { id: "v4-5", size: "S", color: "Black", colorHex: "#000000", stock: 1, isAvailable: true },
      { id: "v4-6", size: "M", color: "Black", colorHex: "#000000", stock: 2, isAvailable: true },
      { id: "v4-7", size: "L", color: "Black", colorHex: "#000000", stock: 1, isAvailable: true },
      { id: "v4-8", size: "XL", color: "Black", colorHex: "#000000", stock: 1, isAvailable: true },
    ],
    type: "Busui Friendly",
    inner: "Hijab",
    isAvailable: true,
    totalStock: 10,
    rentalPeriods: [
      {
        id: "r2",
        variantId: "v4-2", // M, Navy Blue
        startDate: "2025-10-30",
        endDate: "2025-11-01",
        renterId: "user2",
        renterName: "Fatimah Zahra",
        status: "active",
      },
    ],
    createdAt: "2025-10-22T09:15:00Z",
  },
  {
    id: "5",
    name: "Luxury Clutch - Rose Gold",
    description:
      "Premium rose gold clutch with crystal embellishments. Perfect accessory for your special day. Spacious interior.",
    brand: "Glamour Accessories",
    price: 75000,
    originalPrice: 100000,
    discountPercentage: 25,
    images: ["/image-hijab-8.jpeg"],
    variants: [
      { id: "v5-1", size: "One Size", color: "Rose Gold", colorHex: "#B76E79", stock: 3, isAvailable: true },
      { id: "v5-2", size: "One Size", color: "Silver", colorHex: "#C0C0C0", stock: 3, isAvailable: true },
      { id: "v5-3", size: "One Size", color: "Gold", colorHex: "#FFD700", stock: 2, isAvailable: true },
    ],
    type: "Clutch",
    inner: "Accessories",
    isAvailable: true,
    totalStock: 8,
    rentalPeriods: [],
    createdAt: "2025-10-25T11:00:00Z",
  },
  {
    id: "6",
    name: "Complete One Set - Purple Majesty",
    description:
      "All-in-one complete set: dress, hijab, inner, and clutch. Perfect purple coordination for hassle-free styling.",
    brand: "Ratu Kebaya",
    price: 320000,
    originalPrice: 450000,
    discountPercentage: 29,
    images: ["/image-hijab-11.jpeg", "/image-hijab11.jpeg"],
    variants: [
      { id: "v6-1", size: "S", color: "Purple", colorHex: "#800080", stock: 1, isAvailable: true },
      { id: "v6-2", size: "M", color: "Purple", colorHex: "#800080", stock: 1, isAvailable: true },
      { id: "v6-3", size: "L", color: "Purple", colorHex: "#800080", stock: 1, isAvailable: true },
      { id: "v6-4", size: "XL", color: "Purple", colorHex: "#800080", stock: 0, isAvailable: false },
      { id: "v6-5", size: "S", color: "Magenta", colorHex: "#FF00FF", stock: 1, isAvailable: true },
      { id: "v6-6", size: "M", color: "Magenta", colorHex: "#FF00FF", stock: 0, isAvailable: false },
      { id: "v6-7", size: "L", color: "Magenta", colorHex: "#FF00FF", stock: 1, isAvailable: true },
    ],
    type: "One Set",
    inner: "Hijab",
    isAvailable: true,
    totalStock: 5,
    rentalPeriods: [
      {
        id: "r3",
        variantId: "v6-2", // M, Purple
        startDate: "2025-11-10",
        endDate: "2025-11-12",
        renterId: "user3",
        renterName: "Aisha Rahman",
        status: "active",
      },
      {
        id: "r4",
        variantId: "v6-3", // L, Purple
        startDate: "2025-11-20",
        endDate: "2025-11-22",
        renterId: "user4",
        renterName: "Maryam Hassan",
        status: "active",
      },
    ],
    createdAt: "2025-10-12T16:45:00Z",
  },
]

// Helper function to get unique brands
export function getUniqueBrands(): string[] {
  return Array.from(new Set(mockProducts.map((p) => p.brand))).sort()
}

// Helper function to get unique colors from all variants
export function getUniqueColors(): Array<{ name: string; hexCode: string }> {
  const colorMap = new Map<string, string>()
  mockProducts.forEach((product) => {
    product.variants.forEach((variant) => {
      colorMap.set(variant.color, variant.colorHex)
    })
  })
  return Array.from(colorMap.entries())
    .map(([name, hexCode]) => ({ name, hexCode }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

// Helper function to get price range
export function getPriceRange(): { min: number; max: number } {
  const prices = mockProducts.map((p) => p.price)
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}
