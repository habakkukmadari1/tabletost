import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-red-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center transform rotate-12">
                <div className="w-4 h-4 bg-red-600 rounded-full"></div>
              </div>
              <span className="text-2xl font-bold">Table Toss</span>
            </div>
            <p className="text-red-100 leading-relaxed">
              Crafting sweet moments with our handmade donuts, cakes, and cookies since 2024.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#menu" className="text-red-100 hover:text-white transition-colors">Menu</a>
              </li>
              <li>
                <a href="#about" className="text-red-100 hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#merch" className="text-red-100 hover:text-white transition-colors">Merchandise</a>
              </li>
              <li>
                <a href="#contact" className="text-red-100 hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-red-300" />
                <span className="text-red-100">+256 763083987</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-red-300" />
                <span className="text-red-100">hello@tabletoss.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-red-300 mt-1" />
                <span className="text-red-100">123 kampala<br />Uganda kampala, 12345</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <p className="text-red-100 mb-4">Stay connected for latest updates and offers</p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-red-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-red-200 mb-4 md:mb-0">
            © 2024 Table Toss. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-red-200 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-red-200 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
