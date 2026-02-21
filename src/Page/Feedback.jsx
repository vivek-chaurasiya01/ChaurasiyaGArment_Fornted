import React, { useState } from 'react';
import { Star, Send, CheckCircle, AlertCircle, Loader2, Upload, X, Phone, Mail, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

const Feedback = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        rating: 0,
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [hoveredRating, setHoveredRating] = useState(0);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRatingClick = (rating) => {
        setFormData(prev => ({ ...prev, rating }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('email', formData.email);
            data.append('message', formData.message);
            data.append('rating', formData.rating);
            if (image) {
                data.append('image', image);
            }

            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/feedback`, {
                method: 'POST',
                body: data,
            });

            const result = await response.json();

            if (result.success) {
                setStatus({
                    type: 'success',
                    message: result.message || 'Thank you for your feedback!'
                });
                setFormData({ name: '', email: '', message: '', rating: 0 });
                setImage(null);
                setImagePreview(null);
            } else {
                throw new Error(result.message || 'Failed to submit feedback');
            }
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.message || 'Unable to submit feedback. Please try again.'
            });
        } finally {
            setIsLoading(false);
        }
    };

    const demoFeedbacks = [
        { name: "Rahul Sharma", rating: 5, message: "Excellent quality products! Very satisfied with my purchase.", date: "2 days ago" },
        { name: "Priya Singh", rating: 5, message: "Great customer service and fast delivery. Highly recommended!", date: "5 days ago" },
        { name: "Amit Kumar", rating: 4, message: "Good quality clothing at reasonable prices.", date: "1 week ago" },
    ];

    return (
        <div className="bg-white" style={{ marginTop: '130px' }}>
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 md:py-24 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
                        We Value Your Opinion
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight">
                        Share Your Feedback
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4 font-semibold">
                        Help Us Serve You Better
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Your feedback helps us improve our products and services. Share your experience with us.
                    </p>
                </div>
            </div>

            {/* Info Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                        <MessageCircle className="w-12 h-12 text-gray-900 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Why Feedback Matters</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Your feedback helps us improve our products and services. We value every opinion and use it to enhance your shopping experience.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                        <Phone className="w-12 h-12 text-gray-900 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">We'll Contact You</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-3">
                            Our team will reach out within 24-48 hours via phone or email to discuss your feedback.
                        </p>
                        <div className="space-y-1 text-sm">
                            <p className="text-gray-700 font-medium">📞 +91 7309890876</p>
                            <p className="text-gray-700 font-medium">📧 chauarsiyavivk657@gmail.com</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                        <div className="flex items-center gap-2 mb-4">
                            <Instagram className="w-6 h-6 text-gray-900" />
                            <Facebook className="w-6 h-6 text-gray-900" />
                            <Twitter className="w-6 h-6 text-gray-900" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Connect With Us</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                            Follow us on social media for updates and offers.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-10 h-10 bg-gray-900 hover:bg-gray-700 rounded-lg flex items-center justify-center text-white transition">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-gray-900 hover:bg-gray-700 rounded-lg flex items-center justify-center text-white transition">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-gray-900 hover:bg-gray-700 rounded-lg flex items-center justify-center text-white transition">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Form and Demo Feedbacks */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Feedback Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg border border-gray-200">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Submit Your Feedback</h2>
                            <p className="text-gray-600 mb-8">We'd love to hear about your experience with Chaurasiya Garments</p>

                            {status.message && (
                                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                                    status.type === 'success' 
                                        ? 'bg-green-50 text-green-700 border border-green-200' 
                                        : 'bg-red-50 text-red-700 border border-red-200'
                                }`}>
                                    {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                                    <p className="font-medium text-sm sm:text-base">{status.message}</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Rating */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Rate Your Experience <span className="text-red-500">*</span>
                                    </label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => handleRatingClick(star)}
                                                onMouseEnter={() => setHoveredRating(star)}
                                                onMouseLeave={() => setHoveredRating(0)}
                                                className="transition-transform hover:scale-110"
                                            >
                                                <Star
                                                    size={32}
                                                    className={`${
                                                        star <= (hoveredRating || formData.rating)
                                                            ? 'fill-yellow-400 text-yellow-400'
                                                            : 'text-gray-300'
                                                    } transition-colors`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                    {formData.rating > 0 && (
                                        <p className="text-sm text-gray-600 mt-2">
                                            You rated: {formData.rating} star{formData.rating > 1 ? 's' : ''}
                                        </p>
                                    )}
                                </div>

                                {/* Name & Email */}
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Your Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white text-sm sm:text-base"
                                            placeholder="Your name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white text-sm sm:text-base"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Your Feedback <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white resize-none text-sm sm:text-base"
                                        placeholder="Share your experience with us..."
                                    ></textarea>
                                </div>

                                {/* Image Upload */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Upload Image (Optional)
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        />
                                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-gray-900 transition-all bg-white">
                                            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-sm text-gray-600">
                                                {image ? image.name : 'Click to upload an image'}
                                            </p>
                                        </div>
                                    </div>

                                    {imagePreview && (
                                        <div className="mt-4 relative inline-block">
                                            <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-xl border-2 border-gray-200" />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setImage(null);
                                                    setImagePreview(null);
                                                }}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading || formData.rating === 0}
                                    className="w-full bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white font-bold py-3 sm:py-4 rounded-xl shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Submit Feedback
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Recent Feedbacks Sidebar */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-900">Recent Feedbacks</h3>
                        {demoFeedbacks.map((feedback, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                                <div className="flex items-center justify-between mb-3">
                                    <h4 className="font-bold text-gray-900">{feedback.name}</h4>
                                    <span className="text-xs text-gray-500">{feedback.date}</span>
                                </div>
                                <div className="flex gap-1 mb-3">
                                    {[...Array(feedback.rating)].map((_, i) => (
                                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">{feedback.message}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Feedback;
