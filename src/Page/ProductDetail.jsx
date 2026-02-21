import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Star,
  ArrowLeft,
  Minus,
  Plus,
} from "lucide-react";
import { handleProtectedAction } from '../utils/authUtils';
import AuthModal from '../Component/AuthModal';

const ProductDetail = () => {
  const { id, productId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id, productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const identifier = productId || id;

      const endpoint = productId
        ? `${import.meta.env.VITE_API_BASE_URL}/api/product/by-productId/${identifier}`
        : `${import.meta.env.VITE_API_BASE_URL}/api/product/${identifier}`;

      const res = await fetch(endpoint);
      const result = await res.json();
      const productData = result.data || result;

      setProduct(productData);

      // Default first variant
      if (productData.variants?.length > 0) {
        setSelectedVariant(productData.variants[0]);
      }
    } catch (err) {
      console.error(err);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate("/products");
    }
  };

  useEffect(() => {
    setSelectedImage(0);
    setSelectedSize(null);
  }, [selectedVariant]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Product not found
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10" style={{ marginTop: '130px' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={20} /> Back
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-6 grid lg:grid-cols-2 gap-10">
          {/* LEFT SIDE IMAGES */}
          <div>
            {/* MAIN IMAGE */}
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={
                  selectedVariant?.images[selectedImage] ||
                  "https://via.placeholder.com/600"
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* THUMBNAILS (ONLY SELECTED VARIANT) */}
            <div className="flex gap-3 mt-4 flex-wrap">
              {selectedVariant?.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE DETAILS */}
          <div>
            <h1 className="text-3xl font-bold mb-3">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded">
                {product.rating} <Star size={14} fill="white" />
              </div>
              <span className="text-gray-500">
                ({product.reviews || 0} reviews)
              </span>
            </div>

            {/* PRICE */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold">
                ₹{product.finalPrice || product.price}
              </span>

              {product.discountPercentage > 0 && (
                <>
                  <span className="line-through text-gray-400">
                    ₹{product.price}
                  </span>
                  <span className="text-green-600 font-bold">
                    {product.discountPercentage}% OFF
                  </span>
                </>
              )}
            </div>

            {/* COLOR SELECT */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Select Color</h3>
              <div className="flex gap-3 flex-wrap">
                {product.variants.map((variant) => (
                  <button
                    key={variant._id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                      selectedVariant?._id === variant._id
                        ? "border-blue-600"
                        : "border-gray-300"
                    }`}
                  >
                    <img
                      src={variant.images[0]}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* SIZE SELECT */}
            {selectedVariant?.sizes?.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Select Size</h3>
                <div className="flex gap-3">
                  {selectedVariant.sizes.map((sizeObj) => (
                    <button
                      key={sizeObj._id}
                      disabled={sizeObj.stock === 0}
                      onClick={() => setSelectedSize(sizeObj)}
                      className={`px-4 py-2 border rounded-lg font-medium ${
                        selectedSize?._id === sizeObj._id
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-300"
                      } ${
                        sizeObj.stock === 0
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      {sizeObj.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="border p-2 rounded"
              >
                <Minus size={16} />
              </button>

              <span className="text-xl font-bold">{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="border p-2 rounded"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">
              <button 
                onClick={() => handleProtectedAction(
                  () => {
                    alert('Added to cart!');
                  },
                  () => setShowAuthModal(true)
                )}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>

              <button 
                onClick={() => handleProtectedAction(
                  () => {
                    alert('Added to wishlist!');
                  },
                  () => setShowAuthModal(true)
                )}
                className="w-14 border rounded-lg flex items-center justify-center hover:bg-gray-100"
              >
                <Heart size={18} />
              </button>
            </div>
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

export default ProductDetail;
