import React, { useState, useEffect } from "react";
import {
  Filter,
  ChevronDown,
  ShoppingCart,
  Heart,
  Star,
  Search,
  Eye,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../Component/ProductCard";
import Loader from "../Component/Loader";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || "");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [inStock, setInStock] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [
    searchQuery,
    priceRange,
    selectedSize,
    selectedColor,
    minRating,
    inStock,
    sortBy,
    currentPage,
  ]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (searchQuery) params.append("search", searchQuery);
      if (priceRange.min > 0) params.append("minPrice", priceRange.min);
      if (priceRange.max < 10000) params.append("maxPrice", priceRange.max);
      if (selectedSize) params.append("size", selectedSize);
      if (selectedColor) params.append("color", selectedColor);
      if (minRating > 0) params.append("minRating", minRating);
      if (inStock) params.append("inStock", "true");
      if (sortBy && sortBy !== "featured") params.append("sort", sortBy);
      params.append("page", currentPage);
      params.append("limit", 12);

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/product?${params}`,
      );
      const result = await response.json();

      if (result.success) {
        setProducts(result.data || []);
        setTotalProducts(result.totalProducts || 0);
        setTotalPages(result.totalPages || 1);
      } else {
        setProducts([]);
        setTotalProducts(0);
      }
    } catch (error) {
      console.error("Error:", error);
      setProducts([]);
      setTotalProducts(0);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setPriceRange({ min: 0, max: 10000 });
    setSelectedSize("");
    setSelectedColor("");
    setMinRating(0);
    setInStock(false);
    setSortBy("featured");
    setCurrentPage(1);
    setSearchParams({});
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen" style={{ marginTop: '130px' }}>
      {/* Hero Section - Desktop Only */}
      <div className="hidden lg:block relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-8xl mx-auto px-8 py-16">
          <div className="text-center text-white">
            <h1 className="text-5xl lg:text-6xl font-black mb-4 drop-shadow-lg">
              All Products
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Discover our complete collection of premium quality products
            </p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-bold">{products.length}+ Products</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-bold">Free Delivery</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-bold">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Sort Bar - Desktop */}
      <div className="hidden lg:block bg-gray-900 border-b border-gray-800 shadow-sm">
        <div
          className="max-w-8xl mx-auto py-4"
          style={{ paddingLeft: "30px", paddingRight: "30px" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-gray-400 font-medium">
                Showing {products.length} of {totalProducts} products
              </span>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-6 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl hover:border-indigo-500 hover:bg-gray-700 transition-all font-bold text-sm text-gray-300 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating_desc">Highest Rated</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-bold text-sm shadow-md hover:shadow-lg"
              >
                <SlidersHorizontal size={18} /> Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="bg-white shadow-sm lg:hidden mt-[20px]">
        <div className="px-4 py-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 pr-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
            />
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          </div>
        </div>
      </div>

      {/* Mobile Filter & Sort Bar */}
      <div className="bg-white border-y border-gray-200 lg:hidden">
        <div className="flex">
          <button
            onClick={() => setShowFilters(true)}
            className="flex-1 flex items-center justify-center gap-2 py-3 border-r border-gray-200 font-medium text-sm"
          >
            <SlidersHorizontal size={18} /> Filters
          </button>
          <button
            onClick={() =>
              setSortBy(sortBy === "price_asc" ? "price_desc" : "price_asc")
            }
            className="flex-1 flex items-center justify-center gap-2 py-3 font-medium text-sm"
          >
            <ChevronDown size={18} /> Sort
          </button>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          ></div>
          <div className="absolute right-0 top-0 bottom-0 w-full sm:w-96 bg-gray-900 overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-slate-800 to-gray-800 text-white p-6 flex justify-between items-center z-10 border-b border-gray-700">
              <h3 className="font-black text-2xl text-gray-900">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-700 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-8">
              <button
                onClick={clearFilters}
                className="text-sm font-bold text-indigo-400 hover:text-indigo-300 underline"
              >
                Clear All Filters
              </button>

              <div>
                <h4 className="font-bold text-base mb-4 text-gray-200">
                  Price Range
                </h4>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  value={priceRange.max}
                  onChange={(e) =>
                    setPriceRange({
                      ...priceRange,
                      max: parseInt(e.target.value),
                    })
                  }
                  className="w-full accent-indigo-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-sm font-bold text-gray-400 mt-3">
                  <span>₹{priceRange.min}</span>
                  <span>₹{priceRange.max}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base mb-4 text-gray-200">Size</h4>
                <div className="flex flex-wrap gap-3">
                  {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                    <button
                      key={size}
                      onClick={() =>
                        setSelectedSize(selectedSize === size ? "" : size)
                      }
                      className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center text-sm font-bold transition-all ${
                        selectedSize === size
                          ? "border-indigo-500 bg-indigo-500/20 text-indigo-400 scale-110"
                          : "border-gray-700 text-gray-400 hover:border-indigo-500"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base mb-4 text-gray-200">
                  Color
                </h4>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "Black", class: "bg-black" },
                    { name: "White", class: "bg-white border-2 border-gray-600" },
                    { name: "Blue", class: "bg-blue-600" },
                    { name: "Red", class: "bg-rose-500" },
                    { name: "Green", class: "bg-emerald-500" },
                    { name: "Yellow", class: "bg-yellow-400" },
                  ].map((color) => (
                    <button
                      key={color.name}
                      onClick={() =>
                        setSelectedColor(
                          selectedColor === color.name ? "" : color.name,
                        )
                      }
                      className={`w-10 h-10 rounded-full ${color.class} ring-offset-2 transition-all cursor-pointer ${
                        selectedColor === color.name
                          ? "ring-4 ring-gray-900 scale-110"
                          : "hover:ring-2 ring-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base mb-4 text-gray-200">
                  Minimum Rating
                </h4>
                <div className="flex flex-col gap-3">
                  {[3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() =>
                        setMinRating(minRating === rating ? 0 : rating)
                      }
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                        minRating === rating
                          ? "border-indigo-500 bg-indigo-500/20 text-indigo-400"
                          : "border-gray-700 text-gray-400 hover:border-indigo-500"
                      }`}
                    >
                      {rating}
                      <Star
                        size={14}
                        className={
                          minRating === rating
                            ? "fill-indigo-400 text-indigo-400"
                            : "text-gray-500"
                        }
                      />{" "}
                      & Above
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base mb-4 text-gray-200">
                  Stock Status
                </h4>
                <button
                  onClick={() => setInStock(!inStock)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                    inStock
                      ? "border-indigo-500 bg-indigo-500/20 text-indigo-400"
                      : "border-gray-700 text-gray-400 hover:border-indigo-500"
                  }`}
                >
                  <span>In Stock Only</span>
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    inStock ? "bg-indigo-500 border-indigo-500" : "border-gray-600"
                  }`}>
                    {inStock && <span className="text-white text-xs">✓</span>}
                  </div>
                </button>
              </div>
            </div>
            <div className="sticky bottom-0 bg-gray-900 border-t border-gray-800 p-6">
              <button
                onClick={() => setShowFilters(false)}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-8xl mx-auto lg:px-8 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
          {loading ? (
            <Loader />
          ) : products.length === 0 ? (
            <div className="col-span-full text-center py-20 text-gray-500">
              No products found
            </div>
          ) : (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
