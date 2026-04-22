// ============================================
// AQUAGEL - Products Data & CRUD Operations
// ============================================

const CATEGORIES = [
  { id: 0, name: "Aquagel Stationeries", icon: "✏️", slug: "stationeries" },
  { id: 1, name: "World & Sri Lanka Maps", icon: "🗺️", slug: "maps" },
  { id: 2, name: "Animals & Insects", icon: "🦋", slug: "animals" },
  { id: 3, name: "Solar System & Planets", icon: "🪐", slug: "solar-system" },
  { id: 4, name: "Human Body & Parts", icon: "🫀", slug: "human-body" },
  { id: 5, name: "Others", icon: "📦", slug: "others" }
];

const SEED_PRODUCTS = [
  {
    id: "prod_001", name: "World Political Map", category: 1,
    description: "Detailed world political map showing all countries and capitals",
    imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80",
    price: "LKR 350", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-10", featured: true
  },
  {
    id: "prod_002", name: "Sri Lanka District Map", category: 1,
    description: "Complete Sri Lanka district map with all provinces clearly marked",
    imageUrl: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&q=80",
    price: "LKR 280", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-11", featured: true
  },
  {
    id: "prod_003", name: "Solar System Poster", category: 3,
    description: "Vibrant solar system poster with all eight planets and their details",
    imageUrl: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&q=80",
    price: "LKR 320", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-12", featured: true
  },
  {
    id: "prod_004", name: "Human Body Anatomy", category: 4,
    description: "Full human body anatomy chart showing organs and skeletal structure",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&q=80",
    price: "LKR 380", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-13", featured: true
  },
  {
    id: "prod_005", name: "Tropical Insects Chart", category: 2,
    description: "Colorful tropical insects identification chart perfect for classrooms",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    price: "LKR 295", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-14", featured: false
  },
  {
    id: "prod_006", name: "Wild Animals of Asia", category: 2,
    description: "Asian wildlife poster featuring tigers leopards elephants and deer",
    imageUrl: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80",
    price: "LKR 310", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-15", featured: false
  },
  {
    id: "prod_007", name: "Aquagel Pencil Set", category: 0,
    description: "Premium Aquagel branded pencil set with 24 vibrant drawing colors",
    imageUrl: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80",
    price: "LKR 450", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-16", featured: true
  },
  {
    id: "prod_008", name: "Human Digestive System", category: 4,
    description: "Educational digestive system chart for biology students and teachers",
    imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    price: "LKR 290", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-17", featured: false
  },
  {
    id: "prod_009", name: "Giant World Map Coloring", category: 1,
    description: "Giant world map coloring poster ideal for classroom wall display",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    price: "LKR 1200", isGiantPoster: true, giantSize: "3x4",
    dateAdded: "2024-01-18", featured: true
  },
  {
    id: "prod_010", name: "Educational Alphabet Chart", category: 5,
    description: "Colorful alphabet learning chart with pictures for kindergarten children",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    price: "LKR 260", isGiantPoster: false, giantSize: null,
    dateAdded: "2024-01-19", featured: false
  }
];

// ---- Storage Operations ----
function initProducts() {
  if (!localStorage.getItem('aq_products')) {
    localStorage.setItem('aq_products', JSON.stringify(SEED_PRODUCTS));
  }
  if (!localStorage.getItem('aq_categories')) {
    localStorage.setItem('aq_categories', JSON.stringify(CATEGORIES));
  }
}

function getProducts() {
  initProducts();
  return JSON.parse(localStorage.getItem('aq_products') || '[]');
}

function getCategories() {
  initProducts();
  return JSON.parse(localStorage.getItem('aq_categories') || '[]');
}

function getProductById(id) {
  return getProducts().find(p => p.id === id);
}

function getProductsByCategory(catId) {
  return getProducts().filter(p => p.category === parseInt(catId));
}

function getFeaturedProducts() {
  return getProducts().filter(p => p.featured);
}

function getGiantPosters() {
  return getProducts().filter(p => p.isGiantPoster);
}

function saveProduct(product) {
  const products = getProducts();
  const idx = products.findIndex(p => p.id === product.id);
  if (idx >= 0) {
    products[idx] = product;
  } else {
    product.id = 'prod_' + Date.now();
    product.dateAdded = new Date().toISOString().split('T')[0];
    products.push(product);
  }
  localStorage.setItem('aq_products', JSON.stringify(products));
  return product;
}

function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id);
  localStorage.setItem('aq_products', JSON.stringify(products));
}

function saveCategories(cats) {
  localStorage.setItem('aq_categories', JSON.stringify(cats));
}

function countWords(str) {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

function truncateDescription(desc) {
  const words = desc.trim().split(/\s+/);
  return words.slice(0, 12).join(' ');
}

// SEO Settings
function getSEOSettings() {
  const defaults = {
    homeTitle: "Aquagel Educational Maps & Posters | Sri Lanka",
    homeDesc: "Buy educational maps, posters and giant coloring posters in Sri Lanka. World maps, Sri Lanka maps, solar system, human body posters. Aquagel brand.",
    homeKeywords: "educational posters Sri Lanka, world map poster, Sri Lanka map, solar system poster, human body poster, giant coloring poster, Aquagel"
  };
  return JSON.parse(localStorage.getItem('aq_seo') || JSON.stringify(defaults));
}

function saveSEOSettings(settings) {
  localStorage.setItem('aq_seo', JSON.stringify(settings));
}
