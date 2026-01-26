import { useState, useEffect } from 'react';
import { ShoppingBag, Star, Heart, Share2, Search, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import CatalogBanner from '../components/CatalogBanner';

interface Product {
  id: string;
  name: string;
  category: 'donuts' | 'cakes' | 'cookies' | 'cupcakes';
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  badge?: string;
  inStock: boolean;
}

const products: Product[] = [
  // Donuts
  {
    id: 'd1',
    name: 'Classic Glazed Donut',
    category: 'donuts',
    price: 2.50,
    rating: 4.8,
    reviews: 342,
    image: '🍩',
    description: 'Traditional glazed donut with perfect sweetness',
    badge: 'BESTSELLER',
    inStock: true
  },
  {
    id: 'd2',
    name: 'Chocolate Paradise',
    category: 'donuts',
    price: 3.00,
    originalPrice: 3.50,
    rating: 4.9,
    reviews: 289,
    image: '🍫',
    description: 'Rich chocolate coating with creamy filling',
    badge: 'SALE',
    inStock: true
  },
  {
    id: 'd3',
    name: 'Maple Bacon Donut',
    category: 'donuts',
    price: 3.75,
    rating: 4.7,
    reviews: 156,
    image: '🥓',
    description: 'Sweet maple glaze with crispy bacon bits',
    inStock: true
  },
  {
    id: 'd4',
    name: 'Strawberry Delight',
    category: 'donuts',
    price: 3.25,
    rating: 4.6,
    reviews: 203,
    image: '🍓',
    description: 'Fresh strawberry frosting with real berries',
    inStock: true
  },
  {
    id: 'd5',
    name: 'Vanilla Dream',
    category: 'donuts',
    price: 2.75,
    rating: 4.5,
    reviews: 178,
    image: '✨',
    description: 'Smooth vanilla glaze with sprinkle coating',
    inStock: true
  },
  {
    id: 'd6',
    name: 'Lemon Zest',
    category: 'donuts',
    price: 2.99,
    rating: 4.7,
    reviews: 124,
    image: '🍋',
    description: 'Bright lemon flavor with sugar dusting',
    badge: 'NEW',
    inStock: true
  },

  // Cakes
  {
    id: 'c1',
    name: 'Red Velvet Cake',
    category: 'cakes',
    price: 35.00,
    originalPrice: 40.00,
    rating: 4.9,
    reviews: 421,
    image: '🎂',
    description: 'Classic red velvet with cream cheese frosting',
    badge: 'BESTSELLER',
    inStock: true
  },
  {
    id: 'c2',
    name: 'Chocolate Lava Cake',
    category: 'cakes',
    price: 32.00,
    rating: 4.8,
    reviews: 356,
    image: '🍰',
    description: 'Decadent chocolate with molten center',
    inStock: true
  },
  {
    id: 'c3',
    name: 'Vanilla Celebration',
    category: 'cakes',
    price: 28.00,
    rating: 4.6,
    reviews: 234,
    image: '🧁',
    description: 'Light vanilla sponge with buttercream',
    badge: 'NEW',
    inStock: true
  },
  {
    id: 'c4',
    name: 'Strawberry Cheesecake',
    category: 'cakes',
    price: 38.00,
    rating: 4.9,
    reviews: 298,
    image: '🍓',
    description: 'Rich cheesecake with fresh strawberry topping',
    inStock: true
  },
  {
    id: 'c5',
    name: 'Carrot Cake Supreme',
    category: 'cakes',
    price: 30.00,
    rating: 4.7,
    reviews: 187,
    image: '🥕',
    description: 'Moist carrot cake with walnut cream frosting',
    inStock: true
  },
  {
    id: 'c6',
    name: 'Black Forest Cake',
    category: 'cakes',
    price: 42.00,
    rating: 4.8,
    reviews: 203,
    image: '🍫',
    description: 'Chocolate cake with cherries and whipped cream',
    badge: 'PREMIUM',
    inStock: true
  },

  // Cookies
  {
    id: 'k1',
    name: 'Chocolate Chip Cookie',
    category: 'cookies',
    price: 1.50,
    rating: 4.9,
    reviews: 562,
    image: '🍪',
    description: 'Classic cookie loaded with chocolate chips',
    badge: 'BESTSELLER',
    inStock: true
  },
  {
    id: 'k2',
    name: 'Oatmeal Raisin',
    category: 'cookies',
    price: 1.75,
    rating: 4.6,
    reviews: 234,
    image: '🌾',
    description: 'Chewy oatmeal with plump raisins',
    inStock: true
  },
  {
    id: 'k3',
    name: 'Peanut Butter Bliss',
    category: 'cookies',
    price: 1.99,
    rating: 4.8,
    reviews: 389,
    image: '🥜',
    description: 'Rich peanut butter flavor in every bite',
    inStock: true
  },
  {
    id: 'k4',
    name: 'Macadamia Nut',
    category: 'cookies',
    price: 2.25,
    rating: 4.7,
    reviews: 145,
    image: '🌳',
    description: 'Premium macadamia nuts in buttery cookie',
    badge: 'NEW',
    inStock: true
  },
  {
    id: 'k5',
    name: 'Double Chocolate',
    category: 'cookies',
    price: 2.00,
    originalPrice: 2.50,
    rating: 4.9,
    reviews: 412,
    image: '🍫',
    description: 'Double chocolate goodness for choco lovers',
    badge: 'SALE',
    inStock: true
  },
  {
    id: 'k6',
    name: 'Almond Joy',
    category: 'cookies',
    price: 2.10,
    rating: 4.5,
    reviews: 167,
    image: '🥥',
    description: 'Coconut and almond cookie perfection',
    inStock: true
  },

  // Cupcakes
  {
    id: 'u1',
    name: 'Vanilla Dream Cupcake',
    category: 'cupcakes',
    price: 4.50,
    rating: 4.7,
    reviews: 234,
    image: '🧁',
    description: 'Fluffy vanilla cake with vanilla frosting',
    inStock: true
  },
  {
    id: 'u2',
    name: 'Chocolate Fudge',
    category: 'cupcakes',
    price: 4.99,
    rating: 4.8,
    reviews: 312,
    image: '🍫',
    description: 'Moist chocolate with fudgy frosting',
    badge: 'BESTSELLER',
    inStock: true
  },
  {
    id: 'u3',
    name: 'Red Velvet Cup',
    category: 'cupcakes',
    price: 5.00,
    originalPrice: 5.50,
    rating: 4.9,
    reviews: 289,
    image: '❤️',
    description: 'Elegant red velvet with cream cheese frosting',
    badge: 'SALE',
    inStock: true
  },
  {
    id: 'u4',
    name: 'Lemon Burst',
    category: 'cupcakes',
    price: 4.75,
    rating: 4.6,
    reviews: 156,
    image: '🍋',
    description: 'Tangy lemon cake with zest frosting',
    badge: 'NEW',
    inStock: true
  },
  {
    id: 'u5',
    name: 'Strawberry Shortcake',
    category: 'cupcakes',
    price: 5.25,
    rating: 4.8,
    reviews: 198,
    image: '🍓',
    description: 'Fresh strawberry with whipped frosting',
    inStock: true
  },
  {
    id: 'u6',
    name: 'Salted Caramel',
    category: 'cupcakes',
    price: 5.50,
    rating: 4.7,
    reviews: 267,
    image: '🍯',
    description: 'Sweet caramel with sea salt accent',
    inStock: true
  }
];

export default function MerchandiseCatalog() {
  // Fixed JSX structure with proper nesting
  const [selectedCategory, setSelectedCategory] = useState<'all' | Product['category']>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const categories = [
    { id: 'all', label: 'All Products', icon: '🎯' },
    { id: 'donuts', label: 'Donuts', icon: '🍩' },
    { id: 'cakes', label: 'Cakes', icon: '🎂' },
    { id: 'cookies', label: 'Cookies', icon: '🍪' },
    { id: 'cupcakes', label: 'Cupcakes', icon: '🧁' }
  ];

  const [items, setItems] = useState<Product[]>(products);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: true });
        if (error || !data) {
          return;
        }

        const mapped = (data as any[]).map(p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          price: Number(p.price),
          originalPrice: p.original_price ?? undefined,
          rating: Number(p.rating ?? 5),
          reviews: p.reviews ?? 0,
          // Prefer the first of `image_urls`, fallback to legacy `image_url`
          image: (p.image_urls && Array.isArray(p.image_urls) && p.image_urls[0]) || p.image_url || '🍩',
          description: p.description ?? '',
          badge: p.badge ?? undefined,
          inStock: p.in_stock !== undefined ? Boolean(p.in_stock) : true
        } as Product));

        if (mounted) setItems(mapped);
      } catch (err) {
        // keep fallback
      }
    };

    load();
    return () => { mounted = false };
  }, []);

  let filteredProducts = items.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image
    });
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <CatalogBanner />
      <div className="bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Search and Filter Bar */}
          <div className="mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-600 transition-colors appearance-none cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                  selectedCategory === cat.id
                    ? 'bg-red-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-red-600'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8 text-gray-600">
          <p className="text-lg font-semibold">
            Showing <span className="text-red-600">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((product, idx) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${idx * 30}ms` }}
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-3 left-3 z-10">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
                    product.badge === 'BESTSELLER' ? 'bg-orange-500' :
                    product.badge === 'SALE' ? 'bg-red-600' :
                    product.badge === 'NEW' ? 'bg-blue-600' :
                    'bg-purple-600'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all"
              >
                <Heart
                  size={20}
                  className={`transition-colors ${
                    wishlist.includes(product.id)
                      ? 'fill-red-600 text-red-600'
                      : 'text-gray-400 group-hover:text-red-600'
                  }`}
                />
              </button>

              {/* Image Section */}
              <button
                onClick={() => navigate(`/product/${product.id}`)}
                className="w-full"
              >
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 h-48 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {product.image}
                  </div>
                  {product.originalPrice && (
                    <div className="absolute bottom-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                      SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </div>
                  )}
                </div>
              </button>

              {/* Content */}
              <div className="p-4">
                {/* Category */}
                <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">
                  {product.category}
                </span>

                {/* Name */}
                <button
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="w-full text-left hover:text-red-600 transition-colors"
                >
                  <h3 className="text-lg font-bold text-gray-900 mt-2 line-clamp-2 underline">
                    {product.name}
                  </h3>
                </button>

                {/* Description */}
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-3">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? 'fill-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-gray-700">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mt-4">
                  <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="mt-4">
                  {product.inStock ? (
                    <span className="text-xs font-semibold text-green-600">✓ In Stock</span>
                  ) : (
                    <span className="text-xs font-semibold text-red-600">✗ Out of Stock</span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white font-bold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={18} />
                    Add
                  </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-8">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
        </div>
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
          opacity: 0;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}