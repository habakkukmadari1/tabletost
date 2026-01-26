import { ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Merchandise() {
  const { addToCart } = useCart();
  const tshirts = [
    {
      id: 1,
      name: 'Classic Red Tee',
      price: 24.99,
      color: 'Red',
      description: 'Soft cotton with Table Toss logo'
    },
    {
      id: 2,
      name: 'White Logo Tee',
      price: 24.99,
      color: 'White',
      description: 'Premium comfort with red branding'
    },
    {
      id: 3,
      name: 'Donut Lover Tee',
      price: 27.99,
      color: 'Red',
      description: 'Express your love for donuts'
    }
  ];

  return (
    <section id="merch" className="relative py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
              Table Toss Merchandise
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Show your love for Table Toss with our exclusive merchandise collection
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tshirts.map((shirt) => (
            <div
              key={shirt.id}
              className="group bg-gradient-to-br from-red-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 bg-gradient-to-br from-red-100 to-white flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>

                <div className={`relative w-48 h-64 rounded-2xl ${shirt.color === 'Red' ? 'bg-gradient-to-br from-red-500 to-red-600' : 'bg-white border-4 border-red-200'} shadow-2xl flex items-center justify-center transform group-hover:scale-105 transition-all duration-500`}>
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${shirt.color === 'Red' ? 'text-white' : 'text-red-600'}`}>
                      Table Toss
                    </div>
                    <div className={`text-sm ${shirt.color === 'Red' ? 'text-white' : 'text-red-500'} mt-2`}>
                      Est. 2024
                    </div>
                  </div>
                </div>

                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-50">
                  <Heart className="text-red-500" size={20} />
                </button>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{shirt.name}</h3>
                <p className="text-gray-600 mb-1">Color: {shirt.color}</p>
                <p className="text-gray-600 mb-4">{shirt.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-red-600">
                    ${shirt.price}
                  </span>
                  <button 
                    onClick={() => addToCart({
                      id: `merch-${shirt.id}`,
                      name: shirt.name,
                      price: shirt.price,
                      category: 'merchandise'
                    })}
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                  >
                    <ShoppingBag size={20} />
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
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
            d="M0,64 C320,28 480,108 720,64 C960,20 1120,100 1440,64 L1440,120 L0,120 Z"
            fill="#7F1D1D"
          />
        </svg>
      </div>
    </section>
  );
}
