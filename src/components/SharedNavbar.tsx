import { ShoppingBag, Menu, User, LogOut, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { supabase } from '../supabaseClient';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { getTotalItems } = useCart();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img 
              src="/logo.png" 
              alt="Table Toss Logo" 
              className="w-12 h-12 object-contain"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
              Table Toss
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigate('/#menu')}
              className={`font-medium transition-colors ${
                isActive('/') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigate('/catalog')}
              className={`font-medium transition-colors ${
                isActive('/catalog') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'
              }`}
            >
              Catalog
            </button>
            <a href="/#about" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              About
            </a>
            <a href="/#contact" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              Contact
            </a>

            {/* Cart Icon */}
            <button
              onClick={() => navigate('/checkout')}
              className="relative bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-semibold transition-colors flex items-center space-x-2"
            >
              <ShoppingBag size={20} />
              <span>{getTotalItems()}</span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
              >
                <User size={20} />
                <span>{user ? 'Account' : 'Login'}</span>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2">
                  {user ? (
                    <>
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 transition-colors"
                      >
                        My Profile
                      </button>
                      <button
                        onClick={() => {
                          navigate('/orders');
                          setDropdownOpen(false);
                        }}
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

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-3 border-t border-gray-200 pt-4">
            <button
              onClick={() => {
                navigate('/');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 rounded"
            >
              Home
            </button>
            <button
              onClick={() => {
                navigate('/catalog');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 rounded"
            >
              Catalog
            </button>
            <a href="/#about" className="block px-4 py-2 text-gray-700 hover:bg-red-50 rounded">
              About
            </a>
            <a href="/#contact" className="block px-4 py-2 text-gray-700 hover:bg-red-50 rounded">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
