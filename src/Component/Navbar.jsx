import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, X, Heart, ChevronDown, LogOut, Package } from "lucide-react";
import ShopMegaMenu from "./ShopMegaMenu";
import { topbarAPI } from '../apiService';
import { isUserLoggedIn, handleProtectedAction, getCurrentUser, logoutUser } from '../utils/authUtils';
import AuthModal from './AuthModal';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [topbarMessages, setTopbarMessages] = useState([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTopbar();
  }, []);

  const fetchTopbar = async () => {
    try {
      const result = await topbarAPI.getTopbar();
      if (result.success) {
        setTopbarMessages(result.data.filter(item => item.isActive));
      }
    } catch (error) {
      console.error('Error fetching topbar:', error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserDropdown && !event.target.closest('.user-dropdown-container')) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserDropdown]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "All Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Feedback", path: "/feedback" },
    { name: "Get Quote", path: "/get-quote" },
  ];

  const isActive = (path) => {
    if (path === "/products") {
      return location.pathname === "/products";
    }
    if (path === "/shop" || path === "/products") {
      return (
        location.pathname.startsWith("/shop") ||
        location.pathname === "/products"
      );
    }
    return location.pathname === path;
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const handleSearchClick = () => {
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <div className="fixed w-full top-0 z-50">
      {/* Top Bar */}
      <div 
        className="text-white h-10 flex items-center justify-center overflow-hidden border-b border-gray-800"
        style={{ backgroundColor: topbarMessages[0]?.backgroundColor || '#111827' }}
      >
        <marquee
          className="text-[11px] sm:text-xs tracking-wide font-medium"
          behavior="scroll"
          direction="left"
          scrollamount="5"
          style={{ color: topbarMessages[0]?.textColor || '#ffffff' }}
        >
          {topbarMessages.length > 0 ? (
            topbarMessages.map((msg, index) => (
              <span key={msg._id}>
                ✨ {msg.message}
                {index < topbarMessages.length - 1 && " • "}
              </span>
            ))
          ) : (
            "✨ Welcome to Chaurasiya Garments"
          )}
        </marquee>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg py-3" : "bg-white py-4 shadow-md"
        }`}
      >
        <div className="max-w-8xl mx-auto pl-5 pr-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <div className="h-14 sm:h-16 flex items-center">
                <img
                  src="/WhatsApp_Image_2026-02-15_at_00.52.39-removebg-preview.png"
                  alt="CHAURASIYA"
                  className="h-60 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Center Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={`font-semibold text-sm tracking-wide transition-all duration-200 ${
                  isActive("/")
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Home
              </Link>

              <ShopMegaMenu />

              <Link
                to="/products"
                className={`font-semibold text-sm tracking-wide transition-all duration-200 ${
                  isActive("/products")
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                All Products
              </Link>

              <Link
                to="/about"
                className={`font-semibold text-sm tracking-wide transition-all duration-200 ${
                  isActive("/about")
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                About
              </Link>

              <Link
                to="/contact"
                className={`font-semibold text-sm tracking-wide transition-all duration-200 ${
                  isActive("/contact")
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Contact
              </Link>

              <Link
                to="/feedback"
                className={`font-semibold text-sm tracking-wide transition-all duration-200 ${
                  isActive("/feedback")
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Feedback
              </Link>

              <Link
                to="/get-quote"
                className={`font-semibold text-sm tracking-wide transition-all duration-200 ${
                  isActive("/get-quote")
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Get Quote
              </Link>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="hidden lg:flex items-center relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  className="w-48 focus:w-64 bg-gray-100 border border-gray-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300"
                />
                <Search
                  className="absolute left-3 top-2.5 text-gray-400 cursor-pointer"
                  size={18}
                  onClick={handleSearchClick}
                />
              </div>

              {/* Wishlist */}
              <button
                onClick={() => handleProtectedAction(
                  () => navigate('/wishlist'),
                  () => setShowAuthModal(true)
                )}
                className="hidden sm:flex p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
              >
                <Heart size={20} strokeWidth={2} />
              </button>

              {/* Cart */}
              <button
                onClick={() => handleProtectedAction(
                  () => navigate('/cart'),
                  () => setShowAuthModal(true)
                )}
                className="relative p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
              >
                <ShoppingCart size={20} strokeWidth={2} />
                <span className="absolute top-0 right-0 bg-gray-900 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  2
                </span>
              </button>

              {/* User */}
              {isUserLoggedIn() ? (
                <div className="relative user-dropdown-container">
                  <button
                    onClick={() => setShowUserDropdown(!showUserDropdown)}
                    className="hidden sm:flex items-center gap-2 p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                  >
                    <User size={20} strokeWidth={2} />
                    <ChevronDown size={16} className={`transition-transform ${showUserDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown */}
                  {showUserDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-sm font-semibold text-gray-900">{getCurrentUser()?.name}</p>
                        <p className="text-xs text-gray-500 truncate">{getCurrentUser()?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition"
                        onClick={() => setShowUserDropdown(false)}
                      >
                        <User size={18} />
                        <span className="text-sm font-medium">My Profile</span>
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition"
                        onClick={() => setShowUserDropdown(false)}
                      >
                        <Package size={18} />
                        <span className="text-sm font-medium">My Orders</span>
                      </Link>
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          logoutUser(navigate);
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition w-full"
                      >
                        <LogOut size={18} />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="hidden sm:flex p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                >
                  <User size={20} strokeWidth={2} />
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full bg-white border-t border-gray-200 shadow-lg transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block text-base font-semibold transition-all ${
                isActive(link.path)
                  ? "text-gray-900 pl-4 border-l-4 border-gray-900"
                  : "text-gray-600 hover:text-gray-900 hover:pl-4"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t border-gray-200 pt-4 mt-4 space-y-4">
            {isUserLoggedIn() ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <User size={18} />
                  </div>
                  <span className="font-medium">My Profile</span>
                </Link>
                <Link
                  to="/orders"
                  className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <Package size={18} />
                  </div>
                  <span className="font-medium">My Orders</span>
                </Link>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    logoutUser(navigate);
                  }}
                  className="flex items-center space-x-3 text-red-600 hover:text-red-700 transition-colors w-full"
                >
                  <div className="bg-red-50 p-2 rounded-lg">
                    <LogOut size={18} />
                  </div>
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setShowAuthModal(true);
                }}
                className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 transition-colors w-full"
              >
                <div className="bg-gray-100 p-2 rounded-lg">
                  <User size={18} />
                </div>
                <span className="font-medium">Login / Register</span>
              </button>
            )}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                handleProtectedAction(
                  () => navigate('/wishlist'),
                  () => setShowAuthModal(true)
                );
              }}
              className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 transition-colors w-full"
            >
              <div className="bg-gray-100 p-2 rounded-lg">
                <Heart size={18} />
              </div>
              <span className="font-medium">My Wishlist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          // Modal will close automatically
        }}
      />
    </div>
  );
};

export default Navbar;
