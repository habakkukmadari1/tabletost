import { ShoppingBag, Menu, User, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { supabase } from '../supabaseClient';
import DonutViewer3D from './DonutViewer3D';
import CartSidebar from './CartSidebar';

export default function Hero() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [itemHovered, setItemHovered] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getTotalItems } = useCart();

  // 0 = donut, 1 = item 1, 2 = item 2, 3 = item 3, 4 = item 4
  const carouselItems = ['donut', '1', '2', '3', '4'];
  const itemDurations = [4000, 2000, 2000, 2000, 2000]; // Donut shows for 4s, others for 2s
  const bgImages = ['1', '2', '3', '4', '5', '6', '7'];

  // Carousel animation effect
  useEffect(() => {
    let currentIndex = 0;
    
    const rotateItem = () => {
      const duration = itemDurations[currentIndex];
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % carouselItems.length;
        setCurrentItemIndex(currentIndex);
        rotateItem();
      }, duration);
    };
    
    rotateItem();
    
    return () => {
      // Cleanup if needed
    };
  }, []);

  // Background image carousel effect
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % bgImages.length);
    }, 3500);

    return () => {
      clearInterval(bgTimer);
    };
  }, [bgImages.length]);

  const handleOrderClick = () => {
    if (!user) {
      alert('Please log in first to place an order');
      navigate('/login');
    } else {
      // Handle order flow
      alert('Order flow coming soon!');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-red-50 via-white to-red-50">
      {/* Loading Screen with Logo */}
      <div className="animate-logo-loading fixed inset-0 w-screen h-screen bg-gradient-to-br from-red-50 via-white to-red-50 flex items-center justify-center z-[9999] overflow-hidden">
        {/* Animated Donut Background */}
        <div className="absolute inset-0 opacity-20">
          {/* Donut 1 */}
          <div className="animate-float-1 absolute top-1/4 left-1/4">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#d4a373" strokeWidth="16"/>
              <circle cx="60" cy="60" r="45" fill="none" stroke="#ff6b6b" strokeWidth="8" opacity="0.7"/>
            </svg>
          </div>
          
          {/* Donut 2 */}
          <div className="animate-float-2 absolute top-1/3 right-1/4">
            <svg width="140" height="140" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#d4a373" strokeWidth="16"/>
              <circle cx="60" cy="60" r="45" fill="none" stroke="#ff6b6b" strokeWidth="8" opacity="0.7"/>
            </svg>
          </div>
          
          {/* Donut 3 */}
          <div className="animate-float-3 absolute bottom-1/4 left-1/3">
            <svg width="100" height="100" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#d4a373" strokeWidth="16"/>
              <circle cx="60" cy="60" r="45" fill="none" stroke="#ff6b6b" strokeWidth="8" opacity="0.7"/>
            </svg>
          </div>
        </div>

        {/* White Transparent Overlay */}
        <div className="absolute inset-0 bg-white/70"></div>

        {/* Logo on top */}
        <img 
          src="/logo.png" 
          alt="Table Toss Loading" 
          className="w-80 h-80 object-contain relative z-10"
        />
      </div>

      {/* Main Content */}
      <div className="animate-content-fade-in">
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img 
              src="/logo.png" 
              alt="Table Toss Logo" 
              className="w-28 h-28 object-contain"
            />
            <span className="text-3xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
              Table Toss
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#menu" className="text-gray-700 hover:text-red-600 transition-colors font-medium">Menu</a>
            <a href="#about" className="text-gray-700 hover:text-red-600 transition-colors font-medium">About</a>
            <button 
              onClick={() => navigate('/catalog')}
              className="text-gray-700 hover:text-red-600 transition-colors font-medium"
            >
              Merchandise
            </button>
            <button 
              onClick={handleOrderClick}
              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <ShoppingBag size={20} />
              <span>Order Now</span>
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="relative w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transition-shadow"
            >
              <ShoppingBag size={20} />
              {getTotalItems() > 0 && (
                <span className="absolute top-0 right-0 bg-yellow-400 text-red-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>

            {/* User Icon Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transition-shadow"
              >
                <User size={20} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 border border-gray-200">
                  {user ? (
                    <>
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="text-sm font-semibold text-gray-900">{user.email}</p>
                        <p className="text-xs text-gray-500">Logged in</p>
                      </div>
                      <button
                        onClick={() => navigate('/profile')}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 transition-colors"
                      >
                        My Profile
                      </button>
                      <button
                        onClick={() => navigate('/orders')}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 transition-colors"
                      >
                        My Orders
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2 border-t border-gray-200"
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          navigate('/login');
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 transition-colors"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => {
                          navigate('/signup');
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 transition-colors border-t border-gray-200"
                      >
                        Sign Up
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={28} className="text-gray-700" />
          </button>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row items-center justify-between">
        {/* Left Side - Text Content */}
        <div className="lg:w-1/2 mb-12 lg:mb-0 animate-slide-in-left relative z-20">
          <h1 className="text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent">
              Sweet Moments
            </span>
            <br />
            <span className="text-gray-900">
              Start Here
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Handcrafted donuts, delicious cakes, and fresh-baked cookies delivered right to your door.
            Experience the perfect blend of flavor and quality.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={() => navigate('/catalog')} className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              Browse All Products
            </button>
            <button className="bg-white text-red-600 px-8 py-4 rounded-full text-lg font-semibold border-2 border-red-600 hover:bg-red-50 transform hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Background Image Carousel - Behind Everything */}
        <div className="absolute left-0 top-0 w-1/2 h-full opacity-20 pointer-events-none z-0 flex items-center justify-center">
          {bgImages.map((bgNum, index) => (
            <img
              key={bgNum}
              src={`/hero_bgimages/bg_hero${bgNum}.png`}
              alt={`Background ${bgNum}`}
              className={`absolute w-3/4 h-3/4 object-contain transition-all duration-700 ${
                index === currentBgIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          ))}
          {/* Overlay for fade effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-white/50"></div>
        </div>

        <div className="lg:w-1/2 relative flex items-center justify-center animate-slide-in-right">
          <div className="relative w-full aspect-square flex items-center justify-center">
            {/* Red glow background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 rounded-full blur-3xl opacity-40 animate-pulse"></div>

            {/* Display: Donut OR Carousel Items (one at a time) */}
            <div 
              className="relative w-4/5 h-4/5 rounded-lg overflow-hidden flex items-center justify-center transition-all duration-300"
              onMouseEnter={() => setItemHovered(true)}
              onMouseLeave={() => setItemHovered(false)}
            >
              {currentItemIndex === 0 ? (
                // Donut (index 0) - 4 seconds display time
                <div className="w-full h-full flex items-center justify-center animate-bounce-in-scale animate-gentle-float">
                  <DonutViewer3D />
                </div>
              ) : (
                // Carousel items 1, 2, 3, 4 (index 1, 2, 3, 4)
                <img
                  key={currentItemIndex}
                  src={`/Herosection_items/${currentItemIndex}hero_item.png`}
                  alt={`Hero Item ${currentItemIndex}`}
                  className={`w-full h-full object-contain animate-bounce-carousel animate-float-carousel ${
                    itemHovered ? 'scale-110' : 'scale-100'
                  } transition-transform duration-300 cursor-pointer`}
                />
              )}
            </div>

            {/* Floating tags */}
            <div className="absolute top-1/4 -right-12 bg-white rounded-2xl shadow-2xl p-4 transform rotate-6 hover:rotate-0 transition-all duration-300">
              <div className="text-red-600 font-bold text-xl">Fresh Daily!</div>
              <div className="text-gray-600 text-sm">Made with love</div>
            </div>

            <div className="absolute bottom-12 -left-12 bg-white rounded-2xl shadow-2xl p-4 transform -rotate-6 hover:rotate-0 transition-all duration-300">
              <div className="text-red-600 font-bold text-xl">20+ Flavors</div>
              <div className="text-gray-600 text-sm">Always delicious</div>
            </div>
          </div>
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
            d="M0,64 C320,100 420,20 720,64 C1020,108 1120,28 1440,64 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
      </div>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}


