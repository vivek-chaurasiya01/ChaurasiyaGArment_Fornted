
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Tag, Star, Package } from 'lucide-react';

const ShopMegaMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [menuSections, setMenuSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    const isShopActive = location.pathname.startsWith('/shop') && location.pathname !== '/products';

    useEffect(() => {
        const fetchCategoriesWithSubcategories = async () => {
            try {
                const [categoriesRes, subcategoriesRes] = await Promise.all([
                    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/category`),
                    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/subcategory`)
                ]);
                
                const categoriesData = await categoriesRes.json();
                const subcategoriesData = await subcategoriesRes.json();
                
                const categories = categoriesData.data || [];
                const subcategories = subcategoriesData.data || [];
                
                // Group subcategories by category
                const transformedData = categories.map(cat => ({
                    title: cat.name,
                    categoryId: cat._id,
                    categorySlug: cat.name.toLowerCase().replace(/['&]/g, '').replace(/\s+/g, '-'),
                    items: subcategories
                        .filter(sub => sub.category._id === cat._id)
                        .map(sub => ({
                            name: sub.name,
                            subCategoryId: sub._id,
                            subCategorySlug: sub.name.toLowerCase().replace(/['()]/g, '').replace(/[\/\s]+/g, '-')
                        }))
                }));
                
                setMenuSections(transformedData);
            } catch (error) {
                console.error('Error fetching categories:', error);
                setMenuSections([]);
            } finally {
                setLoading(false);
            }
        };
        fetchCategoriesWithSubcategories();
    }, []);

    return (
        <div className="relative group">
            <button
                className={`flex items-center gap-1 font-bold text-sm transition-colors py-2 ${isShopActive ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
                onMouseEnter={() => setIsOpen(true)}
            >
                Shop <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Mega Menu Dropdown */}
            <div
                className={`absolute top-full left-1/2 -translate-x-1/2 w-[90vw] max-w-7xl bg-white shadow-2xl rounded-2xl border border-gray-100 p-8 z-50 transition-all duration-300 transform origin-top ${isOpen ? 'opacity-100 scale-100 visible translate-y-0' : 'opacity-0 scale-95 invisible -translate-y-2'}`}
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
                style={{ marginTop: '10px' }}
            >
                <div className="flex gap-8">
                    {/* Main Categories Grid */}
                    <div className="flex-1 grid grid-cols-3 gap-x-8 gap-y-10">
                        {loading ? (
                            <div className="col-span-3 text-center py-8 text-gray-500">Loading...</div>
                        ) : menuSections.length === 0 ? (
                            <div className="col-span-3 text-center py-8 text-gray-500">No categories available</div>
                        ) : (
                            menuSections.map((section, idx) => (
                            <div key={idx} className="space-y-4 group/section">
                                <h3 className="font-bold text-gray-900 text-[15px] border-b-2 border-transparent group-hover/section:border-rose-500 pb-1 w-fit transition-all duration-300">
                                    {section.title}
                                </h3>
                                <ul className="space-y-2.5">
                                    {section.items && section.items.length > 0 ? (
                                        section.items.map((item, itemIdx) => {
                                            const targetPath = `/shop/${section.categorySlug}/${item.subCategorySlug}`;
                                            return (
                                                <li key={itemIdx}>
                                                    <Link
                                                        to={targetPath}
                                                        className={`hover:text-red-600 text-[13px] font-medium transition-colors block hover:translate-x-1 duration-200 ${location.pathname === targetPath ? 'text-red-600 font-bold' : 'text-gray-500'}`}
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            );
                                        })
                                    ) : (
                                        <li className="text-gray-400 text-xs italic">No items</li>
                                    )}
                                </ul>
                            </div>
                        )))}
                    </div>

                    {/* Featured Sidebar (Right Side) - 💸 Offers & Sale */}
                    <div className="w-72 bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6 border border-rose-100 h-fit space-y-6">

                        {/* Sale Section */}
                        <div className="text-center space-y-3">
                            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
                                <Tag size={24} />
                            </div>
                            <h4 className="font-black text-xl text-gray-900">Season's Sale</h4>
                            <p className="text-sm text-gray-600">Flat <span className="font-bold text-rose-600 text-lg">50% OFF</span> on all Occasion Wear.</p>
                            <button className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold py-2.5 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all text-sm">
                                Shop Sale Now
                            </button>
                        </div>

                        {/* Best Sellers Mini */}
                        <div className="pt-6 border-t border-rose-200">
                            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <Star size={16} className="text-amber-500 fill-amber-500" /> Best Sellers
                            </h4>
                            <div className="space-y-3">
                                <Link
                                    to="/shop/mens-wear/shirts"
                                    className="flex items-center gap-3 group"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center shadow-sm text-gray-400">
                                        <Package size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800 group-hover:text-rose-500 transition-colors">Men's Linen Shirts</p>
                                        <span className="text-xs text-green-600 font-bold">Trending</span>
                                    </div>
                                </Link>
                                <Link
                                    to="/shop/womens-wear/sarees"
                                    className="flex items-center gap-3 group"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center shadow-sm text-gray-400">
                                        <Package size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800 group-hover:text-rose-500 transition-colors">Silk Sarees</p>
                                        <span className="text-xs text-orange-500 font-bold">Best Rated</span>
                                    </div>
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopMegaMenu;
