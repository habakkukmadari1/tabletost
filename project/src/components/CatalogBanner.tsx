import { useNavigate } from 'react-router-dom';

export default function CatalogBanner() {
  const navigate = useNavigate();

  return (
    <div className="relative bg-gradient-to-br from-red-50 via-white to-red-50">
      <div className="max-w-7xl mx-auto px-6 py-20 flex items-center justify-between">
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Our Full Catalog</h2>
          <p className="text-lg text-gray-600 mb-6">Handpicked flavors, weekly promotions, and our most-loved items — all in one place.</p>
          <div className="flex space-x-4">
            <button
              onClick={() => navigate('/catalog')}
              className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
            >
              Browse All Products
            </button>
            <button
              onClick={() => navigate('/#menu')}
              className="bg-white border-2 border-red-600 text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-red-50 transition-colors"
            >
              Back To Home
            </button>
          </div>
        </div>

        <div className="hidden lg:block lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <img src="/assets/cakes/cake_promo.png" alt="Promo 1" className="w-full h-40 object-cover rounded-lg shadow-md" />
            <img src="/assets/donuts/donut_promo.png" alt="Promo 2" className="w-full h-40 object-cover rounded-lg shadow-md" />
            <img src="/assets/cookies/cookie_promo.png" alt="Promo 3" className="w-full h-40 object-cover rounded-lg shadow-md" />
            <img src="/assets/Herosection_items/1hero_item.png" alt="Promo 4" className="w-full h-40 object-cover rounded-lg shadow-md" />
          </div>
        </div>
      </div>
    </div>
  );
}
