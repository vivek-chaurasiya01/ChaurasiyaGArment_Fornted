import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2, Package, Truck, Shield, Clock, Phone, Mail, MapPin } from 'lucide-react';

const GetQuote = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        productType: '',
        quantity: '',
        size: '',
        deliveryDate: '',
        description: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/quote`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (result.success) {
                setStatus({
                    type: 'success',
                    message: result.message || 'Quote request submitted successfully! We will contact you soon.'
                });
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    productType: '',
                    quantity: '',
                    size: '',
                    deliveryDate: '',
                    description: '',
                });
            } else {
                throw new Error(result.message || 'Failed to submit quote request');
            }
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.message || 'Unable to submit request. Please try again.'
            });
        } finally {
            setIsLoading(false);
        }
    };

    const productTypes = [
        'Men\'s Wear',
        'Women\'s Wear',
        'Kids Wear',
        'Wedding Collection',
        'Occasion Wear',
        'Custom Order'
    ];

    return (
        <div className="bg-white" style={{ marginTop: '130px' }}>
            {/* Hero Section - Matching About/Contact Theme */}
            <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 md:py-24 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
                        Bulk Orders & Custom Pricing
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight">
                        Get a Quote
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4 font-semibold">
                        Request Custom Pricing
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Looking for bulk orders or custom designs? Fill out the form and we'll get back to you with the best quote.
                    </p>
                </div>
            </div>

            {/* Benefits Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {[
                        { icon: Package, title: 'Bulk Discounts', desc: 'Special pricing for large orders', color: 'from-gray-900 to-gray-700' },
                        { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹999', color: 'from-blue-600 to-blue-800' },
                        { icon: Shield, title: 'Quality Assured', desc: 'Premium fabric guarantee', color: 'from-green-600 to-green-800' },
                        { icon: Clock, title: '24hr Response', desc: 'Quick quote turnaround', color: 'from-purple-600 to-purple-800' },
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 text-center hover:shadow-xl transition">
                            <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                                <item.icon size={32} className="text-white" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Form and Sidebar */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Quote Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg border border-gray-200">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Request a Quote</h2>
                            <p className="text-gray-600 mb-8">Fill in your requirements and we'll respond within 24 hours</p>

                            {status.message && (
                                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                                    status.type === 'success' 
                                        ? 'bg-green-50 text-green-700 border border-green-200' 
                                        : 'bg-red-50 text-red-700 border border-red-200'
                                }`}>
                                    {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                                    <p className="font-medium text-sm">{status.message}</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Contact Info */}
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                            placeholder="Your name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                            placeholder="your@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Phone <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                            placeholder="9876543210"
                                        />
                                    </div>
                                </div>

                                {/* Order Details */}
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <div>
                                        <label htmlFor="productType" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Product Type <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            id="productType"
                                            name="productType"
                                            required
                                            value={formData.productType}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                        >
                                            <option value="">Select type</option>
                                            {productTypes.map((type, i) => (
                                                <option key={i} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Quantity <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            id="quantity"
                                            name="quantity"
                                            required
                                            min="1"
                                            value={formData.quantity}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                            placeholder="e.g., 50"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="size" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Size/Measurements
                                        </label>
                                        <input
                                            type="text"
                                            id="size"
                                            name="size"
                                            value={formData.size}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                            placeholder="S, M, L or Custom"
                                        />
                                    </div>
                                </div>

                                {/* Delivery Date */}
                                <div>
                                    <label htmlFor="deliveryDate" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Expected Delivery Date
                                    </label>
                                    <input
                                        type="date"
                                        id="deliveryDate"
                                        name="deliveryDate"
                                        value={formData.deliveryDate}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Additional Requirements <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        required
                                        rows="5"
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white resize-none"
                                        placeholder="Describe your requirements, preferred colors, designs, or any special requests..."
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Request Quote
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Contact Info */}
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold mb-1">Phone</p>
                                        <p className="text-gray-300 text-sm">+91 7309890876</p>
                                        <p className="text-gray-300 text-sm">+91 7068767516</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold mb-1">Email</p>
                                        <p className="text-gray-300 text-sm break-all">chauarsiyavivk657@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold mb-1">Location</p>
                                        <p className="text-gray-300 text-sm">Rampur Baldhbra Jakhaniya, Ghazipur, UP</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Working Hours */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Working Hours</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                                    <span className="text-gray-600">Monday - Sunday</span>
                                    <span className="font-semibold text-gray-900">8 AM - 8 PM</span>
                                </div>
                                <p className="text-sm text-green-600 font-semibold">✓ Open 7 Days a Week</p>
                            </div>
                        </div>

                        {/* Trust Badge */}
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border-2 border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Trusted by 10,000+</h3>
                            <p className="text-gray-700 text-sm leading-relaxed">
                                Join thousands of satisfied customers who trust Chaurasiya Garments for quality and competitive pricing.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GetQuote;
