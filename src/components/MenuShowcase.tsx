import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { supabase } from '../supabaseClient';

type Category = 'donuts' | 'cakes' | 'cookies';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  rating: number;
  popular?: boolean;
  image?: string;
}

export default function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>('donuts');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);

  const localFallback: Product[] = [
    { id: 1, name: 'Classic Glazed', description: 'Light, fluffy, and perfectly glazed', price: 2.5, category: 'donuts', rating: 5, popular: true, image: '/assets/donuts/download (46).jpeg' },
    { id: 7, name: 'Red Velvet Cake', description: 'Layers of red velvet with cream cheese frosting', price: 35.0, category: 'cakes', rating: 5, popular: true, image: '/assets/cakes/Red Velvet Cake with Cream Cheese Frosting.jpeg' },
    { id: 10, name: 'Chocolate Chip', description: 'Classic cookies loaded with chips', price: 1.5, category: 'cookies', rating: 5, popular: true, image: '/assets/cookies/Chocolate Chip Cookies_ The Ultimate Recipe for Soft and Chewy Perfection.jpeg' }
  ];

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: true });
        if (error || !data) {
          if (mounted) setProducts(localFallback);
          return;
        }

        const mapped = (data as any[]).map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          price: Number(p.price),
          category: p.category as Category,
          rating: Number(p.rating ?? 5),
          popular: Boolean(p.popular),
          image: p.image_url ?? ''
        }));

        if (mounted) setProducts(mapped as Product[]);
      } catch (err) {
        if (mounted) setProducts(localFallback);
      }
    };

    load();
    return () => { mounted = false };
  }, []);

  const filteredProducts = products.filter(p => p.category === activeCategory);

  const categories = [
    { id: 'donuts' as Category, label: 'Donuts', emoji: '🍩' },
    { id: 'cakes' as Category, label: 'Cakes', emoji: '🎂' },
    { id: 'cookies' as Category, label: 'Cookies', emoji: '🍪' }
  ];

  return (
    <section id="menu" className="relative py-20 bg-red-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
              Our Delicious Menu
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handcrafted treats made fresh daily with the finest ingredients
          </p>
        </div>

        <div className="flex justify-center mb-12 space-x-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-xl'
                  : 'bg-white text-gray-700 hover:bg-red-100'
              }`}
            >
              <span className="mr-2">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {product.popular && (
                <div className="bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-semibold px-4 py-2 flex items-center justify-center">
                  ⭐ Popular Choice
                </div>
              )}

              <div className="relative h-64 bg-gradient-to-br from-red-100 via-red-50 to-white flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="relative w-full h-full object-contain p-4 transform group-hover:scale-110 transition-all duration-500"
                  />
                ) : (
                  <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <div className="w-16 h-16 bg-white rounded-full"></div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={18} />
                    <span className="text-gray-700 font-semibold">{product.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-red-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <button 
                    onClick={() => addToCart({
                      id: product.id.toString(),
                      name: product.name,
                      price: product.price,
                      category: product.category
                    })}
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Plus size={20} />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button onClick={() => navigate('/catalog')} className="bg-gradient-to-r from-red-500 to-red-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-full"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,64 C360,108 540,28 720,64 C900,100 1080,20 1440,64 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
