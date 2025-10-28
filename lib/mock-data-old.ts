import type { Product } from "@/types/product"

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
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: false },
      { name: "XL", available: true },
    ],
    colors: [
      { name: "Emerald Green", hexCode: "#50C878" },
      { name: "Gold", hexCode: "#FFD700" },
    ],
    type: "Kebaya",
    inner: "Hijab",
    isAvailable: true,
    stock: 3,
    rentalPeriods: [
      {
        id: "r1",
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
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: true },
    ],
    colors: [
      { name: "Burgundy", hexCode: "#800020" },
      { name: "Navy Blue", hexCode: "#000080" },
    ],
    type: "Cheongsam",
    inner: "Non-Hijab",
    isAvailable: true,
    stock: 5,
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
    sizes: [
      { name: "M", available: true },
      { name: "L", available: true },
      { name: "XL", available: true },
    ],
    colors: [
      { name: "Dusty Pink", hexCode: "#DCAE96" },
      { name: "Mint Green", hexCode: "#98FF98" },
      { name: "Lavender", hexCode: "#E6E6FA" },
    ],
    type: "Bumil Friendly",
    inner: "Hijab",
    isAvailable: true,
    stock: 4,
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
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: false },
      { name: "XL", available: true },
    ],
    colors: [
      { name: "Navy Blue", hexCode: "#000080" },
      { name: "Black", hexCode: "#000000" },
    ],
    type: "Busui Friendly",
    inner: "Hijab",
    isAvailable: true,
    stock: 3,
    rentalPeriods: [
      {
        id: "r2",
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
    sizes: [{ name: "One Size", available: true }],
    colors: [
      { name: "Rose Gold", hexCode: "#B76E79" },
      { name: "Silver", hexCode: "#C0C0C0" },
      { name: "Gold", hexCode: "#FFD700" },
    ],
    type: "Clutch",
    inner: "Accessories",
    isAvailable: true,
    stock: 8,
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
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: true },
      { name: "XL", available: false },
    ],
    colors: [
      { name: "Purple", hexCode: "#800080" },
      { name: "Magenta", hexCode: "#FF00FF" },
    ],
    type: "One Set",
    inner: "Hijab",
    isAvailable: true,
    stock: 2,
    rentalPeriods: [
      {
        id: "r3",
        startDate: "2025-11-10",
        endDate: "2025-11-12",
        renterId: "user3",
        renterName: "Aisha Rahman",
        status: "active",
      },
      {
        id: "r4",
        startDate: "2025-11-20",
        endDate: "2025-11-22",
        renterId: "user4",
        renterName: "Maryam Hassan",
        status: "active",
      },
    ],
    createdAt: "2025-10-12T16:45:00Z",
  },
  {
    id: "7",
    name: "Traditional Kebaya - Mint Delight",
    description:
      "Classic kebaya with modern mint color. Features delicate lace details and traditional brokat fabric.",
    brand: "Heritage Couture",
    price: 280000,
    images: ["/image-hijab-12.jpg", "/image-hijab-2.jpeg"],
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: true },
      { name: "XL", available: true },
    ],
    colors: [
      { name: "Mint", hexCode: "#98FF98" },
      { name: "Peach", hexCode: "#FFE5B4" },
      { name: "White", hexCode: "#FFFFFF" },
    ],
    type: "Kebaya",
    inner: "Hijab",
    isAvailable: true,
    stock: 4,
    rentalPeriods: [],
    createdAt: "2025-10-10T08:30:00Z",
  },
  {
    id: "8",
    name: "Elegant Cheongsam - Ruby Red",
    description:
      "Stunning ruby red cheongsam with intricate embroidery. Perfect for Chinese New Year or formal dinners.",
    brand: "Anggun Collection",
    price: 220000,
    originalPrice: 280000,
    discountPercentage: 21,
    images: ["/image-hijab10.jpg", "/image-hijab-4.webp"],
    sizes: [
      { name: "S", available: false },
      { name: "M", available: true },
      { name: "L", available: true },
    ],
    colors: [
      { name: "Ruby Red", hexCode: "#E0115F" },
      { name: "Emerald", hexCode: "#50C878" },
    ],
    type: "Cheongsam",
    inner: "Hijab",
    isAvailable: true,
    stock: 2,
    rentalPeriods: [],
    createdAt: "2025-10-16T13:20:00Z",
  },
  {
    id: "9",
    name: "Maternity Maxi Dress - Sage Green",
    description:
      "Flowy maternity maxi dress in calming sage green. Ultra-comfortable for expecting mothers. Hijab-friendly.",
    brand: "Mama Style",
    price: 165000,
    images: ["/image-hijab-5.jpeg", "/image-hijab-7.jpeg"],
    sizes: [
      { name: "M", available: true },
      { name: "L", available: true },
      { name: "XL", available: true },
    ],
    colors: [
      { name: "Sage Green", hexCode: "#9DC183" },
      { name: "Cream", hexCode: "#FFFDD0" },
    ],
    type: "Bumil Friendly",
    inner: "Hijab",
    isAvailable: false,
    stock: 0,
    rentalPeriods: [
      {
        id: "r5",
        startDate: "2025-10-28",
        endDate: "2025-11-05",
        renterId: "user5",
        renterName: "Layla Ahmad",
        status: "active",
      },
      {
        id: "r6",
        startDate: "2025-11-08",
        endDate: "2025-11-15",
        renterId: "user6",
        renterName: "Zainab Malik",
        status: "active",
      },
    ],
    createdAt: "2025-10-14T10:00:00Z",
  },
  {
    id: "10",
    name: "Premium Nursing Kaftan - Taupe",
    description:
      "Luxury kaftan designed for nursing mothers. Hidden nursing access with elegant taupe color. Premium fabric.",
    brand: "Elegance by Aisha",
    price: 195000,
    originalPrice: 250000,
    discountPercentage: 22,
    images: ["/image-hijab-8.jpeg", "/image-hijab11.jpeg"],
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: true },
      { name: "XL", available: true },
    ],
    colors: [
      { name: "Taupe", hexCode: "#483C32" },
      { name: "Beige", hexCode: "#F5F5DC" },
      { name: "Brown", hexCode: "#A52A2A" },
    ],
    type: "Busui Friendly",
    inner: "Hijab",
    isAvailable: true,
    stock: 5,
    rentalPeriods: [],
    createdAt: "2025-10-19T15:30:00Z",
  },
  {
    id: "11",
    name: "Designer Clutch - Black Pearl",
    description:
      "Sophisticated black clutch with pearl details. Magnetic closure and satin lining. Holds phone and essentials.",
    brand: "Glamour Accessories",
    price: 85000,
    images: ["/image-hijab-12.jpg"],
    sizes: [{ name: "One Size", available: true }],
    colors: [
      { name: "Black", hexCode: "#000000" },
      { name: "Champagne", hexCode: "#F7E7CE" },
    ],
    type: "Clutch",
    inner: "Accessories",
    isAvailable: true,
    stock: 10,
    rentalPeriods: [],
    createdAt: "2025-10-26T09:45:00Z",
  },
  {
    id: "12",
    name: "Complete Bridal Set - Ivory Dreams",
    description:
      "Full bridal package: kebaya, hijab with veil, inner dress, clutch, and jewelry set. Complete ivory coordination.",
    brand: "Bridal Bliss",
    price: 500000,
    originalPrice: 700000,
    discountPercentage: 29,
    images: ["/image-hijab-11.jpeg", "/image-hijab-12.jpg"],
    sizes: [
      { name: "S", available: true },
      { name: "M", available: true },
      { name: "L", available: true },
    ],
    colors: [
      { name: "Ivory", hexCode: "#FFFFF0" },
      { name: "Champagne", hexCode: "#F7E7CE" },
    ],
    type: "One Set",
    inner: "Hijab",
    isAvailable: true,
    stock: 1,
    rentalPeriods: [
      {
        id: "r7",
        startDate: "2025-12-01",
        endDate: "2025-12-03",
        renterId: "user7",
        renterName: "Nour El-Din",
        status: "active",
      },
    ],
    createdAt: "2025-10-08T12:00:00Z",
  },
]

// Helper function to get unique brands
export function getUniqueBrands(): string[] {
  return Array.from(new Set(mockProducts.map((p) => p.brand))).sort()
}

// Helper function to get unique colors
export function getUniqueColors(): Array<{ name: string; hexCode: string }> {
  const colorMap = new Map<string, string>()
  mockProducts.forEach((product) => {
    product.colors.forEach((color) => {
      colorMap.set(color.name, color.hexCode)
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
