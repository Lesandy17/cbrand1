// Centralized product data
export const menProducts = [
  {
    id: "1",
    name: "Reptile Classic Black",
    price: 149.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    description:
      "Our signature hoodie in classic black. Made from premium cotton blend for ultimate comfort and durability.",
  },
  {
    id: "2",
    name: "Reptile Premium Gray",
    price: 154.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    description: "Elevate your style with our premium gray hoodie. Features a relaxed fit and our iconic logo.",
  },
  {
    id: "3",
    name: "Reptile Signature Navy",
    price: 159.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "new" as const,
    description: "Deep navy blue hoodie with contrast stitching. Perfect for layering in any season.",
  },
  {
    id: "4",
    name: "Reptile Limited Edition",
    price: 199.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "limited" as const,
    description: "Limited edition hoodie with exclusive design. Only 100 pieces available worldwide.",
  },
  {
    id: "5",
    name: "Reptile Oversized Black",
    price: 169.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    description: "Oversized fit for maximum comfort. Features drop shoulders and an extra roomy body.",
  },
  {
    id: "6",
    name: "Reptile Vintage Wash",
    price: 179.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "sale" as const,
    discount: 15,
    description: "Vintage wash treatment gives this hoodie a lived-in look and ultra-soft feel.",
  },
  {
    id: "7",
    name: "Reptile Tech Fleece",
    price: 189.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    description: "Advanced tech fleece material provides warmth without the weight. Perfect for cooler days.",
  },
  {
    id: "8",
    name: "Reptile Graphic Print",
    price: 164.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "new" as const,
    description: "Bold graphic print on the back makes a statement. Limited run design.",
  },
  // New products
  {
    id: "9",
    name: "Reptile Urban Camo",
    price: 174.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "new" as const,
    description: "Urban camouflage pattern with premium cotton blend. Perfect for streetwear enthusiasts.",
  },
  {
    id: "10",
    name: "Reptile Reflective",
    price: 184.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    description: "Features reflective details that shine in low light. Safety meets style.",
  },
  {
    id: "11",
    name: "Reptile Heavyweight",
    price: 194.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    description: "Our heaviest weight hoodie for maximum warmth and durability. Premium construction.",
  },
  {
    id: "12",
    name: "Reptile Summer Edition",
    price: 139.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "sale" as const,
    discount: 20,
    description: "Lightweight summer hoodie made from breathable cotton. Perfect for cool summer evenings.",
  },
  {
    id: "13",
    name: "Reptile Distressed",
    price: 169.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "sale" as const,
    discount: 10,
    description: "Vintage-inspired distressed details for an authentic worn-in look. Each piece is unique.",
  },
]

export const womenProducts = [
  {
    id: "101",
    name: "Reptile Women's Classic Black",
    price: 149.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    description: "Our signature women's hoodie in classic black. Premium cotton blend for ultimate comfort.",
  },
  {
    id: "102",
    name: "Reptile Women's Premium Gray",
    price: 154.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    description: "Elevate your style with our premium gray hoodie. Features a relaxed fit and feminine cut.",
  },
  {
    id: "103",
    name: "Reptile Women's Signature Navy",
    price: 159.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "new" as const,
    description: "Deep navy blue hoodie with contrast stitching. Perfect for any season.",
  },
  {
    id: "104",
    name: "Reptile Women's Limited Edition",
    price: 199.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "limited" as const,
    description: "Limited edition hoodie with exclusive design. Only 100 pieces worldwide.",
  },
  {
    id: "105",
    name: "Reptile Women's Oversized Pink",
    price: 169.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    description: "Oversized fit in trendy pink. Features drop shoulders and an extra roomy body.",
  },
  {
    id: "106",
    name: "Reptile Women's Vintage Wash",
    price: 179.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "sale" as const,
    discount: 15,
    description: "Vintage wash treatment for a lived-in look and ultra-soft feel.",
  },
  // New products
  {
    id: "107",
    name: "Reptile Women's Cropped",
    price: 139.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "new" as const,
    description: "Trendy cropped design with a modern silhouette. Perfect for layering.",
  },
  {
    id: "108",
    name: "Reptile Women's Pastel Dream",
    price: 159.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "new" as const,
    description: "Soft pastel colors with a dreamy aesthetic. Made from our softest cotton blend.",
  },
  {
    id: "109",
    name: "Reptile Women's Athleisure",
    price: 169.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    description: "Performance-inspired design with technical fabrics. Perfect for active lifestyles.",
  },
  {
    id: "110",
    name: "Reptile Women's Boyfriend Fit",
    price: 164.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    description: "Relaxed boyfriend fit with an effortlessly cool vibe. Comfort meets style.",
  },
  {
    id: "111",
    name: "Reptile Women's Summer Light",
    price: 129.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "sale" as const,
    discount: 25,
    description: "Ultra-lightweight summer hoodie in breathable fabric. Perfect for cool evenings.",
  },
  {
    id: "112",
    name: "Reptile Women's Embroidered",
    price: 189.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "sale" as const,
    discount: 10,
    description: "Intricate embroidery details add a touch of elegance to this premium hoodie.",
  },
]

// Helper function to get all products
export const getAllProducts = () => [...menProducts, ...womenProducts]

// Helper function to get product by ID
export const getProductById = (id: string) => {
  return getAllProducts().find((product) => product.id === id)
}

// Helper function to get new arrivals
export const getNewArrivals = () => {
  return getAllProducts().filter((product) => product.badge === "new")
}

// Helper function to get bestsellers
export const getBestsellers = () => {
  return getAllProducts().filter((product) => product.badge === "bestseller")
}

// Helper function to get sale items
export const getSaleItems = () => {
  return getAllProducts().filter((product) => product.badge === "sale")
}

// Helper function to search products
export const searchProducts = (query: string) => {
  const lowerCaseQuery = query.toLowerCase()
  return getAllProducts().filter(
    (product) =>
      product.name.toLowerCase().includes(lowerCaseQuery) || product.description.toLowerCase().includes(lowerCaseQuery),
  )
}
