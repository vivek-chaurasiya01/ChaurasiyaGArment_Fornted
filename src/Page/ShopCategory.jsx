import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronDown, ShoppingCart, Heart, Star, SlidersHorizontal, Search, X } from 'lucide-react';
import ProductCard from '../Component/ProductCard';
import Loader from '../Component/Loader';

const ShopCategory = () => {
    const { categorySlug, subCategorySlug } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categoryName, setCategoryName] = useState('');
    const [subCategoryName, setSubCategoryName] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    
    const [searchQuery, setSearchQuery] = useState('');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState('featured');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchProducts();
    }, [categorySlug, subCategorySlug, searchQuery, priceRange, selectedSize, selectedColor, minRating, sortBy, currentPage]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            
            const params = new URLSearchParams();
            if (subCategorySlug) {
                const subCatRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/subcategory`);
                const subCatData = await subCatRes.json();
                const subCat = subCatData.data?.find(s => 
                    s.name.toLowerCase().replace(/['()]/g, '').replace(/[\/\s]+/g, '-') === subCategorySlug
                );
                if (subCat) {
                    params.append('subCategory', subCat._id);
                    setSubCategoryName(subCat.name);
                    setCategoryName(subCat.category?.name || '');
                }
            }
            
            if (searchQuery) params.append('search', searchQuery);
            if (priceRange.min > 0) params.append('minPrice', priceRange.min);
            if (priceRange.max < 10000) params.append('maxPrice', priceRange.max);
            if (selectedSize) params.append('size', selectedSize);
            if (selectedColor) params.append('color', selectedColor);
            if (minRating > 0) params.append('minRating', minRating);
            if (sortBy !== 'featured') params.append('sort', sortBy);
            params.append('page', currentPage);
            params.append('limit', 12);
            
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/product?${params}`);
            const result = await response.json();
            
            if (result.success) {
                setProducts(result.data || []);
                setTotalPages(result.totalPages || 1);
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    const clearFilters = () => {
        setSearchQuery('');
        setPriceRange({ min: 0, max: 10000 });
        setSelectedSize('');
        setSelectedColor('');
        setMinRating(0);
        setSortBy('featured');
        setCurrentPage(1);
    };

    return (
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen" style={{ marginTop: '130px' }}>
            {/* Mobile Header */}
            <div className="bg-white shadow-sm sticky top-0 z-40 lg:hidden">
                <div className="px-4 py-3">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search in this category..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2.5 pl-10 pr-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
                        />
                        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                    </div>
                </div>
            </div>

            {/* Hero Section - Desktop Only */}
            <div className="hidden lg:block relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200')"}}></div>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                
                <div className="relative max-w-8xl mx-auto py-16" style={{paddingLeft: '30px', paddingRight: '30px'}}>
                    <div className="text-center text-white">
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                            <span className="text-sm font-bold">{categoryName}</span>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-black mb-4 drop-shadow-lg">{subCategoryName || categoryName}</h1>
                        <p className="text-lg lg:text-xl text-white/90 max-w-2xl mx-auto mb-6">Discover premium quality products curated just for you</p>
                        <div className="flex items-center justify-center gap-4 text-sm">
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <span className="font-bold">{products.length}+ Products</span>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <span className="font-bold">Free Delivery</span>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <span className="font-bold">7 Days Return</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter & Sort Bar - Desktop */}
            <div className="hidden lg:block bg-white border-b shadow-sm">
                <div className="max-w-8xl mx-auto py-4" style={{paddingLeft: '30px', paddingRight: '30px'}}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-gray-600 font-medium">Showing {products.length} products</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => setSortBy(sortBy === 'price_asc' ? 'price_desc' : 'price_asc')}
                                className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all font-bold text-sm"
                            >
                                Sort: {sortBy === 'price_asc' ? 'Low to High' : sortBy === 'price_desc' ? 'High to Low' : 'Featured'} <ChevronDown size={16} />
                            </button>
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

            {/* Mobile Filter & Sort Bar */}
            <div className="bg-white border-y border-gray-200 sticky top-[60px] z-30 lg:hidden">
                <div className="flex">
                    <button 
                        onClick={() => setShowFilters(true)}
                        className="flex-1 flex items-center justify-center gap-2 py-3 border-r border-gray-200 font-medium text-sm"
                    >
                        <SlidersHorizontal size={18} /> Filters
                    </button>
                    <button 
                        onClick={() => setSortBy(sortBy === 'price_asc' ? 'price_desc' : 'price_asc')}
                        className="flex-1 flex items-center justify-center gap-2 py-3 font-medium text-sm"
                    >
                        <ChevronDown size={18} /> Sort
                    </button>
                </div>
            </div>

            {/* Filter Modal */}
            {showFilters && (
                <div className="fixed inset-0 z-50 animate-fadeIn">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowFilters(false)}></div>
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-4xl max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl animate-scaleIn">
                        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 flex justify-between items-center z-10">
                            <h3 className="font-black text-2xl">Filters</h3>
                            <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                            <button onClick={clearFilters} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 underline mb-6">Clear All Filters</button>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-bold text-base mb-4 text-gray-900">Price Range</h4>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="10000" 
                                        value={priceRange.max}
                                        onChange={(e) => setPriceRange({...priceRange, max: parseInt(e.target.value)})}
                                        className="w-full accent-indigo-600 h-2 bg-gray-200 rounded-lg cursor-pointer" 
                                    />
                                    <div className="flex justify-between text-sm font-bold text-gray-600 mt-3">
                                        <span>₹{priceRange.min}</span>
                                        <span>₹{priceRange.max}</span>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-base mb-4 text-gray-900">Size</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                            <button 
                                                key={size}
                                                onClick={() => setSelectedSize(selectedSize === size ? '' : size)}
                                                className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center text-sm font-bold transition-all ${
                                                    selectedSize === size ? 'border-indigo-600 bg-indigo-50 text-indigo-600 scale-110' : 'border-gray-300 hover:border-indigo-300'
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-base mb-4 text-gray-900">Color</h4>
                                    <div className="flex flex-wrap gap-4">
                                        {[
                                            {name: 'Black', class: 'bg-black'},
                                            {name: 'Blue', class: 'bg-blue-600'},
                                            {name: 'Red', class: 'bg-rose-500'},
                                            {name: 'Green', class: 'bg-emerald-500'}
                                        ].map(color => (
                                            <button 
                                                key={color.name}
                                                onClick={() => setSelectedColor(selectedColor === color.name ? '' : color.name)}
                                                className={`w-10 h-10 rounded-full ${color.class} ring-offset-2 transition-all cursor-pointer ${
                                                    selectedColor === color.name ? 'ring-4 ring-gray-900 scale-110' : 'hover:ring-2 ring-gray-300'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-base mb-4 text-gray-900">Minimum Rating</h4>
                                    <div className="flex flex-col gap-3">
                                        {[3, 4, 5].map(rating => (
                                            <button
                                                key={rating}
                                                onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                                                className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                                                    minRating === rating ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-gray-300 hover:border-indigo-300'
                                                }`}
                                            >
                                                {rating}<Star size={14} className={minRating === rating ? 'fill-indigo-600 text-indigo-600' : 'text-gray-400'} /> & Above
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sticky bottom-0 bg-white border-t p-6">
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

            <div className="max-w-8xl mx-auto py-4" style={{paddingLeft: '30px', paddingRight: '30px'}}>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
                    {loading ? (
                        <Loader />
                    ) : products.length === 0 ? (
                        <div className="col-span-full text-center py-20 text-gray-500">No products found</div>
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

export default ShopCategory;
