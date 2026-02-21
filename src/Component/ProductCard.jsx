import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { handleProtectedAction } from '../utils/authUtils';
import AuthModal from './AuthModal';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [intervalId, setIntervalId] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Extract images from variants
  const allImages = product.variants?.flatMap(v => v.images || []) || [];
  const images = allImages.length > 0 ? allImages : ['https://via.placeholder.com/400'];

  const categorySlug =
    product.category?.name
      ?.toLowerCase()
      .replace(/['&]/g, "")
      .replace(/\s+/g, "-") || "category";

  const subCategorySlug =
    product.subCategory?.name
      ?.toLowerCase()
      .replace(/['()]/g, "")
      .replace(/[\/\s]+/g, "-") || "subcategory";

  const productUrl = `/shop/${categorySlug}/${subCategorySlug}/${product.productId}`;

  const finalPrice = product.finalPrice || (product.price - (product.discountPrice || 0));
  const discountPercentage = product.discountPercentage || 0;

  const handleMouseEnter = () => {
    if (images.length > 1) {
      const id = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 1500);
      setIntervalId(id);
    }
  };

  const handleMouseLeave = () => {
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
    setCurrentImageIndex(0);
  };

  return (
    <Link
      to={productUrl}
      className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* IMAGE SECTION */}
      <div className="relative bg-gray-50 aspect-square overflow-hidden">
        <img
          src={images[currentImageIndex]}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-300"
        />

        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === currentImageIndex ? 'bg-white w-4' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
            {discountPercentage}% OFF
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            handleProtectedAction(
              () => setIsWishlisted(!isWishlisted),
              () => setShowAuthModal(true)
            );
          }}
          className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition ${
            isWishlisted
              ? "bg-red-500 text-white"
              : "bg-white text-gray-600 hover:bg-red-50"
          }`}
        >
          <Heart size={16} className={isWishlisted ? "fill-white" : ""} />
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-2">
        {/* Brand */}
        {product.brand && (
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
            {product.brand}
          </p>
        )}

        {/* Title */}
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1 bg-green-600 text-white text-xs px-2 py-0.5 rounded">
            {product.rating || 4.3}
            <Star size={12} fill="white" />
          </div>
          <span className="text-xs text-gray-500">(124)</span>
        </div>

        {/* Price Section */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-lg font-semibold text-gray-900">
            ₹{finalPrice}
          </span>

          {discountPercentage > 0 && (
            <>
              <span className="text-sm text-gray-400 line-through">
                ₹{product.price}
              </span>
              <span className="text-xs text-green-600 font-medium">
                {discountPercentage}% OFF
              </span>
            </>
          )}
        </div>

        {/* Prime Style Badge */}
        <div className="text-xs text-blue-600 font-medium">✔ Free Delivery</div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          // After successful login, execute the action
          setIsWishlisted(!isWishlisted);
        }}
      />
    </Link>
  );
};

export default ProductCard;
