// Mock data for Poojara Telecom clone

export const categories = [
  { id: 1, name: 'Smart Mobile', slug: 'smart-mobile', icon: 'Smartphone', featured: true },
  { id: 2, name: 'Kitchen Appliances', slug: 'kitchen-appliances', icon: 'UtensilsCrossed' },
  { id: 3, name: 'Small Home Appliance', slug: 'small-home-appliance', icon: 'Fan' },
  { id: 4, name: 'Personal Care Appliances', slug: 'personal-care', icon: 'Sparkles' },
  { id: 5, name: 'iPad, Tablets & Laptops', slug: 'tablets-laptops', icon: 'Laptop' },
  { id: 6, name: 'Accessories', slug: 'accessories', icon: 'Cable' },
  { id: 7, name: 'Smart Wearables', slug: 'smart-wearables', icon: 'Watch' },
  { id: 8, name: 'Smart TV & Audio', slug: 'tv-audio', icon: 'Tv' },
  { id: 9, name: 'Air Conditioners', slug: 'air-conditioners', icon: 'Wind' },
  { id: 10, name: 'Washing Machine', slug: 'washing-machine', icon: 'WashingMachine' },
  { id: 11, name: 'Refrigerator', slug: 'refrigerator', icon: 'Refrigerator' },
  { id: 12, name: 'Keypad Phones', slug: 'keypad-phones', icon: 'Phone' },
  { id: 13, name: 'Projector', slug: 'projector', icon: 'Projector' },
  { id: 14, name: 'Computer Accessories', slug: 'computer-accessories', icon: 'MousePointer' }
];

export const brands = [
  'Apple', 'Samsung', 'Tecno', 'Google', 'Motorola', 'Infinix', 
  'OnePlus', 'Mi', 'Oppo', 'Vivo', 'Realme', 'Nothing', 'LG', 'Sony'
];

export const products = [
  // Smart Mobiles
  { id: 1, name: 'Apple iPhone 15 Pro Max', brand: 'Apple', category: 'smart-mobile', price: 159900, regularPrice: 169900, image: 'https://images.unsplash.com/photo-1696446702288-9af37c90f3e6?w=400', ram: '8GB', storage: '256GB', color: 'Titanium Blue', rating: 4.8, inStock: true, featured: true },
  { id: 2, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'smart-mobile', price: 129999, regularPrice: 139999, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', ram: '12GB', storage: '512GB', color: 'Titanium Gray', rating: 4.7, inStock: true, featured: true },
  { id: 3, name: 'Google Pixel 8 Pro', brand: 'Google', category: 'smart-mobile', price: 84999, regularPrice: 94999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400', ram: '12GB', storage: '256GB', color: 'Obsidian', rating: 4.6, inStock: true },
  { id: 4, name: 'OnePlus 12', brand: 'OnePlus', category: 'smart-mobile', price: 64999, regularPrice: 69999, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', ram: '16GB', storage: '512GB', color: 'Flowy Emerald', rating: 4.5, inStock: true, featured: true },
  { id: 5, name: 'Nothing Phone 2', brand: 'Nothing', category: 'smart-mobile', price: 44999, regularPrice: 49999, image: 'https://images.unsplash.com/photo-1592286927505-b7f6660c238e?w=400', ram: '12GB', storage: '256GB', color: 'White', rating: 4.4, inStock: true },
  { id: 6, name: 'Realme GT 3', brand: 'Realme', category: 'smart-mobile', price: 27999, regularPrice: 31999, image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400', ram: '8GB', storage: '128GB', color: 'Pulse White', rating: 4.3, inStock: true },
  { id: 7, name: 'Vivo X100 Pro', brand: 'Vivo', category: 'smart-mobile', price: 89999, regularPrice: 94999, image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400', ram: '16GB', storage: '512GB', color: 'Asteroid Black', rating: 4.6, inStock: true },
  { id: 8, name: 'Motorola Edge 50 Ultra', brand: 'Motorola', category: 'smart-mobile', price: 54999, regularPrice: 59999, image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400', ram: '12GB', storage: '256GB', color: 'Peach Fuzz', rating: 4.4, inStock: true },

  // Smart TVs
  { id: 9, name: 'Samsung 65" Neo QLED 4K', brand: 'Samsung', category: 'tv-audio', price: 139999, regularPrice: 159999, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400', specs: '65 inch, 4K', rating: 4.7, inStock: true, featured: true },
  { id: 10, name: 'LG 55" OLED TV', brand: 'LG', category: 'tv-audio', price: 124999, regularPrice: 134999, image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400', specs: '55 inch, OLED', rating: 4.8, inStock: true },
  { id: 11, name: 'Sony Bravia 65" 4K', brand: 'Sony', category: 'tv-audio', price: 149999, regularPrice: 169999, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400', specs: '65 inch, 4K HDR', rating: 4.6, inStock: true },

  // Laptops
  { id: 12, name: 'MacBook Pro 14" M3', brand: 'Apple', category: 'tablets-laptops', price: 169900, regularPrice: 179900, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', ram: '16GB', storage: '512GB', rating: 4.9, inStock: true, featured: true },
  { id: 13, name: 'Dell XPS 15', brand: 'Dell', category: 'tablets-laptops', price: 134999, regularPrice: 144999, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400', ram: '32GB', storage: '1TB', rating: 4.7, inStock: true },

  // Air Conditioners
  { id: 14, name: 'Daikin 1.5 Ton 5 Star Split AC', brand: 'Daikin', category: 'air-conditioners', price: 42990, regularPrice: 49990, image: 'https://images.unsplash.com/photo-1631545804989-db2ede1a4e93?w=400', specs: '1.5 Ton, 5 Star', rating: 4.6, inStock: true, featured: true },
  { id: 15, name: 'LG 1.5 Ton Inverter AC', brand: 'LG', category: 'air-conditioners', price: 38990, regularPrice: 45990, image: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?w=400', specs: '1.5 Ton, Inverter', rating: 4.5, inStock: true },

  // Refrigerators
  { id: 16, name: 'Samsung 653L French Door Fridge', brand: 'Samsung', category: 'refrigerator', price: 89990, regularPrice: 99990, image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400', specs: '653L, French Door', rating: 4.7, inStock: true },
  { id: 17, name: 'LG 260L Smart Inverter', brand: 'LG', category: 'refrigerator', price: 26990, regularPrice: 29990, image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400', specs: '260L, 3 Star', rating: 4.4, inStock: true },

  // Washing Machines
  { id: 18, name: 'Samsung 8kg Front Load', brand: 'Samsung', category: 'washing-machine', price: 34990, regularPrice: 39990, image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400', specs: '8kg, Front Load', rating: 4.6, inStock: true },

  // Accessories
  { id: 19, name: 'AirPods Pro 2nd Gen', brand: 'Apple', category: 'accessories', price: 24900, regularPrice: 26900, image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400', rating: 4.8, inStock: true },
  { id: 20, name: 'Samsung Galaxy Buds2 Pro', brand: 'Samsung', category: 'accessories', price: 14999, regularPrice: 17999, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', rating: 4.5, inStock: true }
];

export const banners = [
  {
    id: 1,
    title: '30-Min Delivery',
    subtitle: 'From your nearest store',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200',
    cta: 'Shop Now'
  },
  {
    id: 2,
    title: 'Latest iPhone 15 Series',
    subtitle: 'Starting from ₹79,900',
    image: 'https://images.unsplash.com/photo-1696446702288-9af37c90f3e6?w=1200',
    cta: 'Explore'
  },
  {
    id: 3,
    title: 'Big Savings on Electronics',
    subtitle: 'Up to 40% off on TVs, ACs & More',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200',
    cta: 'View Offers'
  }
];

export const offers = [
  { id: 1, title: 'Bank Offers', description: 'Extra 10% off with HDFC Cards', icon: 'CreditCard' },
  { id: 2, title: 'Free Shipping', description: 'On orders above ₹500', icon: 'Truck' },
  { id: 3, title: 'Easy Returns', description: '7 Days return policy', icon: 'RefreshCw' },
  { id: 4, title: 'Secure Payment', description: '100% secure transactions', icon: 'Shield' }
];

export const getProductsByCategory = (categorySlug) => {
  if (!categorySlug) return products;
  return products.filter(p => p.category === categorySlug);
};

export const getProductById = (id) => {
  return products.find(p => p.id === parseInt(id));
};

export const getFeaturedProducts = () => {
  return products.filter(p => p.featured);
};

export const searchProducts = (query) => {
  const q = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(q) || 
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
};