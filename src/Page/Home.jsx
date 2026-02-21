import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../Component/HeroSlider';
import ProductCard from '../Component/ProductCard';
import { Truck, RefreshCw, Shield, Award, Star, ArrowRight, Phone, Mail, MapPin, TrendingUp, Users, Package, Sparkles } from 'lucide-react';
import { productAPI } from '../apiService';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeaturedProducts();
    }, []);

    const fetchFeaturedProducts = async () => {
        try {
            const result = await productAPI.getProducts({ limit: 8 });
            if (result.success) {
                setFeaturedProducts(result.data || []);
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full bg-white" style={{ marginTop: '130px' }}>
            {/* Hero Slider */}
            <HeroSlider />

            {/* Trust Badges */}
            <div className="bg-gray-50 py-8 border-y border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Truck, title: "Free Shipping", desc: "Above ₹999" },
                            { icon: RefreshCw, title: "7 Days Return", desc: "Easy Exchange" },
                            { icon: Shield, title: "Secure Payment", desc: "100% Safe" },
                            { icon: Award, title: "Premium Quality", desc: "Certified" },
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all">
                                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-3">
                                    <item.icon size={24} className="text-white" />
                                </div>
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base">{item.title}</h3>
                                <p className="text-xs sm:text-sm text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Featured Products */}
            <div className="py-12 md:py-16">
                <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                            Featured Products
                        </h2>
                        <p className="text-gray-600 text-base sm:text-lg">Discover our handpicked collection</p>
                    </div>
                    
                    {loading ? (
                        <div className="text-center py-12 text-gray-500">Loading products...</div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                                {featuredProducts.slice(0, 8).map((product) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                            <div className="text-center mt-10">
                                <Link
                                    to="/products"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
                                >
                                    View All Products <ArrowRight size={20} />
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* About Section */}
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-12 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div>
                            <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
                                Est. December 2020 • 6+ Years
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                                CHAURASIYA GARMENTS
                            </h2>
                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                                Founded in December 2020, we've been serving premium quality clothing to 10,000+ happy customers across India. Our mission is to provide affordable luxury fashion for every Indian family.
                            </p>
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <div className="text-center p-4 bg-white/10 rounded-xl">
                                    <div className="text-2xl sm:text-3xl font-bold mb-1">6+</div>
                                    <div className="text-xs sm:text-sm text-gray-300">Years</div>
                                </div>
                                <div className="text-center p-4 bg-white/10 rounded-xl">
                                    <div className="text-2xl sm:text-3xl font-bold mb-1">10K+</div>
                                    <div className="text-xs sm:text-sm text-gray-300">Customers</div>
                                </div>
                                <div className="text-center p-4 bg-white/10 rounded-xl">
                                    <div className="text-2xl sm:text-3xl font-bold mb-1">500+</div>
                                    <div className="text-xs sm:text-sm text-gray-300">Products</div>
                                </div>
                            </div>
                            <Link
                                to="/about"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all"
                            >
                                Learn More <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-orange-500/20 rounded-3xl transform rotate-3"></div>
                            <img 
                                src="/2f99438d-09dd-46a3-b8e0-16820f0ac71f.jpg" 
                                alt="Store" 
                                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Collections */}
            <div className="py-12 md:py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                            Shop by Category
                        </h2>
                        <p className="text-gray-600 text-base sm:text-lg">Find the perfect outfit for every occasion</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: "Men's Wear", desc: "Shirts, Trousers & More", icon: Users, color: "from-blue-500 to-indigo-600", link: "/products" },
                            { title: "Women's Wear", desc: "Sarees, Suits & Kurtis", icon: Sparkles, color: "from-pink-500 to-rose-600", link: "/products" },
                            { title: "Wedding Collection", desc: "Premium Ethnic Wear", icon: Award, color: "from-purple-500 to-pink-600", link: "/products" },
                        ].map((item, i) => (
                            <Link
                                key={i}
                                to={item.link}
                                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all overflow-hidden"
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
                                <div className="relative">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4`}>
                                        <item.icon size={28} className="text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                                    <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm group-hover:gap-3 transition-all">
                                        Shop Now <ArrowRight size={16} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                            Customer Reviews
                        </h2>
                        <p className="text-gray-600 text-base sm:text-lg">What our customers say about us</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { text: "Amazing quality! Bought a sherwani for my wedding. Everyone loved it!", name: "Rahul Sharma", location: "Delhi" },
                            { text: "Best online shopping experience. Fast delivery and great products.", name: "Priya Singh", location: "Mumbai" },
                            { text: "Been buying for 6 years. Quality never disappoints. Highly recommended!", name: "Amit Kumar", location: "Ghazipur" },
                        ].map((review, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                                <div className="flex gap-1 mb-3">
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4 italic text-sm sm:text-base">"{review.text}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                                        <p className="text-xs text-gray-500">{review.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                                Get in Touch
                            </h2>
                            <p className="text-gray-600 text-base sm:text-lg">We're here to help you find the perfect outfit</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            {[
                                { icon: Phone, title: "Call Us", info: "+91 7309890876" },
                                { icon: Mail, title: "Email Us", info: "chauarsiyavivk657@gmail.com" },
                                { icon: MapPin, title: "Visit Us", info: "Ghazipur, UP" },
                            ].map((item, i) => (
                                <div key={i} className="text-center p-6 bg-gray-50 rounded-xl">
                                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <item.icon size={24} className="text-white" />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-sm text-gray-600 break-all">{item.info}</p>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
                            >
                                Contact Us <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
