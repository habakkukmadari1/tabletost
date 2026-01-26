import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Heart, Share2, ShoppingBag, ChevronLeft, Truck, Shield, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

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
  fullDescription?: string;
}

// All products data
const allProducts: Product[] = [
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
    fullDescription: 'Our signature classic glazed donut is made fresh daily with premium ingredients. The perfect balance of sweetness and texture makes it a customer favorite. Each donut is hand-glazed and dusted with care.',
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
    fullDescription: 'Indulge in our decadent chocolate paradise donut. Rich chocolate coating with a smooth, creamy filling inside. Perfect for chocolate lovers who want to treat themselves.',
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
    fullDescription: 'A unique combination of sweet and savory flavors. Our maple bacon donut features a smooth maple glaze topped with crispy bacon bits. A crowd-pleaser that stands out.',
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
    fullDescription: 'Bright and fruity, our strawberry delight features fresh strawberry frosting with real strawberry pieces. Perfect for spring and summer cravings.',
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
    fullDescription: 'Classic vanilla never goes out of style. Smooth vanilla glaze with colorful sprinkles. Simple, delicious, and perfect for any time of day.',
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
    fullDescription: 'Tangy and refreshing, our lemon zest donut brings brightness to your day. Bright lemon flavor with a fine sugar dusting.',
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
    fullDescription: 'Our signature red velvet cake is a timeless classic. Made with premium red velvet sponge and topped with smooth cream cheese frosting. Perfect for any celebration.',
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
    fullDescription: 'Experience luxury with our chocolate lava cake. Decadent chocolate sponge with a molten chocolate center. Pure indulgence in every slice.',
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
    fullDescription: 'Celebrate with style using our vanilla celebration cake. Light and fluffy vanilla sponge paired with smooth buttercream frosting.',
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
    fullDescription: 'A luxurious combination of creamy cheesecake and fresh strawberries. Our strawberry cheesecake is the perfect dessert for special occasions.',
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
    fullDescription: 'Hearty and delicious, our carrot cake is loaded with fresh carrots and topped with smooth walnut cream frosting.',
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
    fullDescription: 'A European classic, our black forest cake features rich chocolate cake with juicy cherries and fluffy whipped cream.',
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
    fullDescription: 'The timeless classic. Our chocolate chip cookie is loaded with premium chocolate chips. Soft, chewy, and absolutely irresistible.',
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
    fullDescription: 'Hearty and wholesome, our oatmeal raisin cookie combines chewy oatmeal with plump raisins for a satisfying treat.',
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
    fullDescription: 'For peanut butter lovers, our bliss cookie delivers rich peanut butter flavor in every single bite.',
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
    fullDescription: 'Elevated and luxurious, our macadamia nut cookie features premium macadamia nuts in a buttery cookie base.',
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
    fullDescription: 'For the ultimate chocolate lover. Double chocolate goodness with chocolate chips and cocoa-rich dough.',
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
    fullDescription: 'Tropical vibes in every bite. Our almond joy cookie combines coconut and almond flavors beautifully.',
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
    fullDescription: 'Simple elegance at its finest. Our vanilla dream cupcake features fluffy vanilla cake topped with smooth vanilla frosting.',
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
    fullDescription: 'Rich and satisfying, our chocolate fudge cupcake delivers moist chocolate cake with fudgy frosting.',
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
    fullDescription: 'Sophisticated and delicious. Our red velvet cupcake features elegant red velvet cake with smooth cream cheese frosting.',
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
    fullDescription: 'Refreshing and zesty, our lemon burst cupcake brings brightness with tangy lemon cake and zest frosting.',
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
    fullDescription: 'Light and fruity, our strawberry shortcake cupcake combines fresh strawberry flavor with airy whipped frosting.',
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
    fullDescription: 'Sophisticated sweetness, our salted caramel cupcake balances sweet caramel with a subtle sea salt accent.',
    inStock: true
  }
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  const product = allProducts.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <button
            onClick={() => navigate('/catalog')}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-colors"
          >
            Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
        image: product.image
      });
    }
    navigate('/checkout');
  };

  const discountPercent = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <div className="bg-gray-50">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-6 py-6">
        <button
          onClick={() => navigate('/catalog')}
          className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors mb-8"
        >
          <ChevronLeft size={20} />
          <span className="font-semibold">Back to Catalog</span>
        </button>
      </div>

      {/* Product Main Section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Product Image */}
          <div className="flex items-center justify-center">
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl w-full aspect-square flex items-center justify-center overflow-hidden">
              {product.badge && (
                <div className="absolute top-6 left-6 z-10">
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold text-white ${
                    product.badge === 'BESTSELLER' ? 'bg-orange-500' :
                    product.badge === 'SALE' ? 'bg-red-600' :
                    product.badge === 'NEW' ? 'bg-blue-600' :
                    'bg-purple-600'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}
              <div className="text-9xl hover:scale-110 transition-transform duration-300">
                {product.image}
              </div>
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <span className="text-red-600 font-bold text-sm uppercase tracking-wider mb-4">
              {product.category}
            </span>

            {/* Name */}
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? 'fill-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="font-bold text-gray-700">{product.rating}</span>
              </div>
              <span className="text-gray-600">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8 bg-gray-100 p-6 rounded-xl">
              <span className="text-5xl font-bold text-red-600">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                    Save {discountPercent}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              {product.fullDescription || product.description}
            </p>

            {/* Stock Status */}
            <div className="mb-8">
              {product.inStock ? (
                <span className="inline-flex items-center space-x-2 text-green-600 font-bold text-lg">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span>In Stock</span>
                </span>
              ) : (
                <span className="inline-flex items-center space-x-2 text-red-600 font-bold text-lg">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span>Out of Stock</span>
                </span>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border-2 border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center font-bold text-lg border-x border-gray-300 py-3 focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white font-bold text-lg py-3 px-8 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={24} />
                Add to Cart
              </button>
            </div>

            {/* Wishlist and Share */}
            <div className="flex gap-4 pt-8 border-t border-gray-300">
              <button
                onClick={() => setWishlist(!wishlist)}
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:border-red-600 transition-colors"
              >
                <Heart
                  size={20}
                  className={wishlist ? 'fill-red-600 text-red-600' : 'text-gray-400'}
                />
                <span className="font-semibold text-gray-700">
                  {wishlist ? 'Added to Wishlist' : 'Add to Wishlist'}
                </span>
              </button>
              <button className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:border-red-600 transition-colors">
                <Share2 size={20} className="text-gray-400" />
                <span className="font-semibold text-gray-700">Share</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              <div className="text-center">
                <Truck size={32} className="text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">Free Shipping</p>
              </div>
              <div className="text-center">
                <Shield size={32} className="text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">Quality Guaranteed</p>
              </div>
              <div className="text-center">
                <RotateCcw size={32} className="text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">You Might Also Like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relProd, idx) => (
                <div
                  key={relProd.id}
                  onClick={() => navigate(`/product/${relProd.id}`)}
                  className="group bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer animate-slide-up"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {relProd.badge && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
                        relProd.badge === 'BESTSELLER' ? 'bg-orange-500' :
                        relProd.badge === 'SALE' ? 'bg-red-600' :
                        relProd.badge === 'NEW' ? 'bg-blue-600' :
                        'bg-purple-600'
                      }`}>
                        {relProd.badge}
                      </span>
                    </div>
                  )}

                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-40 flex items-center justify-center overflow-hidden relative">
                    <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                      {relProd.image}
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 line-clamp-2 mb-2">
                      {relProd.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-3">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-gray-700">
                        {relProd.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900">
                        ${relProd.price.toFixed(2)}
                      </span>
                      {relProd.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${relProd.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
      </div>
      <Footer />
    </div>
  );
}
