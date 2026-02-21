import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Paperclip, CheckCircle, AlertCircle, Loader2, X, Instagram, Facebook, Twitter, Clock, Sparkles, MessageCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [files, setFiles] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles(selectedFiles);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('email', formData.email);
            data.append('phone', formData.phone);
            data.append('message', formData.message);

            files.forEach((file) => {
                data.append('files', file);
            });

            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/contact`, {
                method: 'POST',
                body: data,
            });

            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                const text = await response.text();
                console.error("Non-JSON response received:", text);
                throw new Error("Server did not return a valid response. Please try again later.");
            }

            const result = await response.json();

            if (result.success) {
                setStatus({
                    type: 'success',
                    message: result.message || 'Thank you! Your message has been sent successfully.'
                });
                setFormData({ name: '', email: '', phone: '', message: '' });
                setFiles([]);
                e.target.reset();
            } else {
                throw new Error(result.message || 'Submission failed. Please check your details.');
            }
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.message || 'Unable to connect to the server. Please check your connection.'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white overflow-hidden" style={{ marginTop: '130px' }}>
            {/* Hero Section with Animations */}
            <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 md:py-24 lg:py-32 overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-10 animate-pulse"></div>
                
                {/* Floating Elements */}
                <div className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-full blur-xl animate-bounce"></div>
                <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium animate-fade-in">
                        <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                        We're Here to Help 24/7
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight animate-fade-in-up">
                        Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white">Touch</span>
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4 font-semibold animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                        Let's Start a Conversation 💬
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                        Have questions about our collection? Need help with an order? We're here to assist you.
                    </p>
                </div>
            </div>

            {/* Contact Info Cards with Hover Animations */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
                    {[
                        {
                            icon: Phone,
                            title: "Call Us",
                            content: ["+91 7309890876", "+91 7068767516"],
                            subtitle: "Mon - Sun: 8 AM - 8 PM",
                            gradient: "from-gray-900 to-gray-700",
                            delay: "0s"
                        },
                        {
                            icon: Mail,
                            title: "Email Us",
                            content: ["chauarsiyavivk657@gmail.com"],
                            subtitle: "We reply within 24 hours",
                            gradient: "from-blue-600 to-blue-800",
                            delay: "0.1s"
                        },
                        {
                            icon: MapPin,
                            title: "Visit Us",
                            content: ["Rampur Baldhbra Jakhaniya", "Ghazipur, Uttar Pradesh"],
                            subtitle: "Open 7 Days a Week",
                            gradient: "from-green-600 to-green-800",
                            delay: "0.2s"
                        }
                    ].map((item, i) => (
                        <div 
                            key={i} 
                            className="group bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up cursor-pointer"
                            style={{animationDelay: item.delay}}
                        >
                            <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                                <item.icon size={32} className="text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition">{item.title}</h3>
                            <div className="space-y-2">
                                {item.content.map((text, idx) => (
                                    <p key={idx} className="text-gray-700 font-semibold text-sm sm:text-base break-all">
                                        {text}
                                    </p>
                                ))}
                            </div>
                            <p className="text-sm text-gray-500 mt-3">{item.subtitle}</p>
                        </div>
                    ))}
                </div>

                {/* Form and Sidebar */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact Form with Animations */}
                    <div className="lg:col-span-2 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6 sm:p-8 md:p-12 rounded-3xl shadow-xl border border-gray-200 overflow-hidden group">
                            {/* Animated Background Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gray-200/30 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-gray-200/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-2">
                                    <MessageCircle className="w-8 h-8 text-gray-900" />
                                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Send us a Message</h2>
                                </div>
                                <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you soon</p>

                                {status.message && (
                                    <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-fade-in ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                                        {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                                        <p className="font-medium text-sm sm:text-base">{status.message}</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                                        <div className="space-y-2 group/input">
                                            <label htmlFor="name" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                Full Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Your Name"
                                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white text-sm sm:text-base hover:border-gray-400"
                                            />
                                        </div>
                                        <div className="space-y-2 group/input">
                                            <label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="your@email.com"
                                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white text-sm sm:text-base hover:border-gray-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="9876543210"
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white text-sm sm:text-base hover:border-gray-400"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                            Your Message <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows="5"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="How can we help you?"
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white resize-none text-sm sm:text-base hover:border-gray-400"
                                        ></textarea>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-sm font-semibold text-gray-700">Attachments (Optional)</label>
                                            {files.length > 0 && (
                                                <button
                                                    type="button"
                                                    onClick={() => setFiles([])}
                                                    className="text-xs text-gray-600 hover:text-gray-900 font-medium transition"
                                                >
                                                    Clear all
                                                </button>
                                            )}
                                        </div>
                                        <div className="relative group/file">
                                            <input
                                                type="file"
                                                multiple
                                                onChange={handleFileChange}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            />
                                            <div className="w-full px-4 py-6 sm:py-8 rounded-2xl border-2 border-dashed border-gray-300 group-hover/file:border-gray-900 group-hover/file:bg-gray-50 transition-all bg-white flex flex-col items-center justify-center gap-2">
                                                <div className="p-3 bg-gray-100 rounded-full group-hover/file:scale-110 transition-transform">
                                                    <Paperclip className="w-6 h-6 text-gray-600 group-hover/file:text-gray-900 transition-colors" />
                                                </div>
                                                <p className="text-gray-700 font-semibold text-sm">
                                                    {files.length > 0 ? `${files.length} file(s) selected` : 'Click to upload files'}
                                                </p>
                                                <p className="text-gray-400 text-xs">Images or PDFs up to 10MB</p>
                                            </div>
                                        </div>

                                        {files.length > 0 && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                                                {files.map((file, idx) => (
                                                    <div key={idx} className="relative bg-white p-3 rounded-xl border border-gray-200 flex items-center gap-2 pr-10 hover:shadow-md transition-shadow animate-fade-in">
                                                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                            <Paperclip className="w-4 h-4 text-gray-600" />
                                                        </div>
                                                        <span className="text-xs font-medium text-gray-700 truncate flex-1">{file.name}</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => setFiles(prev => prev.filter((_, i) => i !== idx))}
                                                            className="absolute right-3 text-gray-400 hover:text-red-500 transition-colors hover:scale-110"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white font-bold py-3 sm:py-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-2 text-sm sm:text-base group/btn"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar with Animations */}
                    <div className="space-y-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                        {/* Store Hours */}
                        <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 sm:p-8 rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-white/10 rounded-lg group-hover:rotate-12 transition-transform">
                                        <Clock size={24} className="text-white" />
                                    </div>
                                    <h3 className="font-bold text-xl">Store Hours</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-3 border-b border-white/10">
                                        <span className="text-gray-300 text-sm">Monday - Sunday</span>
                                        <span className="font-semibold text-sm">8 AM - 8 PM</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-2 text-sm text-green-400 font-semibold">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                        Open 7 Days a Week
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                            <h3 className="font-bold text-gray-900 mb-6 text-lg flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-gray-900" />
                                Follow Us
                            </h3>
                            <div className="flex gap-4">
                                {[
                                    { Icon: Instagram, color: 'hover:bg-pink-600' },
                                    { Icon: Facebook, color: 'hover:bg-blue-600' },
                                    { Icon: Twitter, color: 'hover:bg-sky-500' }
                                ].map((item, i) => (
                                    <a 
                                        key={i} 
                                        href="#" 
                                        className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 ${item.color} hover:text-white transition-all transform hover:-translate-y-2 hover:scale-110 hover:shadow-lg`}
                                    >
                                        <item.Icon className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Info */}
                        <div className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6 sm:p-8 rounded-2xl border-2 border-gray-200 overflow-hidden group hover:shadow-lg transition-all duration-300">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-gray-900 mb-4 text-lg">Quick Response ⚡</h3>
                                <p className="text-gray-700 text-sm leading-relaxed">
                                    We typically respond to all inquiries within 24 hours. For urgent matters, please call us directly.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out;
                }
            `}</style>
        </div>
    );
};

export default Contact;
