import { Clock, Truck, Award, Heart } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Clock,
      title: 'Fresh Daily',
      description: 'Made fresh every morning with premium ingredients',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick delivery straight to your doorstep',
      color: 'from-red-600 to-red-700'
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'Award-winning recipes and exceptional taste',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Each treat crafted with care and passion',
      color: 'from-red-600 to-red-700'
    }
  ];

  return (
    <section className="relative py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
              Why Choose Us
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to bringing you the finest baked goods with unmatched quality and service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                  <Icon className="text-white" size={32} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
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
            d="M0,64 C360,20 540,100 720,64 C900,28 1080,108 1440,64 L1440,120 L0,120 Z"
            fill="#FEF2F2"
          />
        </svg>
      </div>
    </section>
  );
}
