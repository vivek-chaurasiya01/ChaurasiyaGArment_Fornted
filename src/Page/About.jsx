import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Award,
  Truck,
  RefreshCw,
  Shield,
  Star,
  CheckCircle,
  Target,
  Eye,
  Users,
  Quote,
  Calendar,
  TrendingUp,
  Package,
  Sparkles,
  ShoppingBag,
  Clock,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const About = () => {
  return (
    <div className="bg-white" style={{ marginTop: '130px' }}>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
            Est. December 2020 • 6+ Years of Excellence
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight">
            CHAURASIYA GARMENTS
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4 font-semibold">
            Redefining Fashion for Modern India
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Premium clothing inspired by tradition, crafted for modern lifestyle, and trusted by thousands across India
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Explore Collection
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our 6-Year Journey 🎉
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              From December 2020 to today - A journey from a small shop to India's trusted fashion brand
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { year: "2020", title: "The Beginning", desc: "First store opened in Ghazipur with a dream to serve quality fashion", icon: Calendar },
              { year: "2022", title: "Growing Trust", desc: "5,000+ happy customers and earned local community's trust", icon: TrendingUp },
              { year: "2024", title: "Digital Expansion", desc: "Online platform launched - now delivering across India", icon: Package },
              { year: "2025", title: "10K+ Family", desc: "10,000+ satisfied customers and counting...", icon: Users },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <item.icon size={28} className="text-gray-900" />
                  <span className="text-2xl font-bold text-gray-900">{item.year}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story - Detailed */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Story 📖
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p>
                <strong>20 December 2020</strong> - This was the day when Chaurasiya Garments was founded by <strong>Abhishek Chaurasiya</strong>. 
                We started our journey from a small shop in Rampur Baldhbra Jakhaniya, Ghazipur, Uttar Pradesh.
              </p>
              <p>
                Our dream was simple - <strong>to provide premium quality clothing at affordable prices to every Indian</strong>. 
                We knew that good clothes are not just fashion statements, but reflections of confidence and personality.
              </p>
              <p>
                Over the past <strong>6 years</strong>, we have not just built a business, but created a <strong>family</strong>. 
                Today, <strong>10,000+ happy customers</strong> trust Chaurasiya Garments.
              </p>
              <p className="text-gray-900 font-semibold text-lg sm:text-xl italic border-l-4 border-gray-900 pl-4 sm:pl-6 py-2">
                "Every garment that leaves our store carries our hard work, quality commitment, and love for our customers." 💝
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 rounded-3xl transform rotate-3"></div>
              <img 
                src="/2f99438d-09dd-46a3-b8e0-16820f0ac71f.jpg" 
                alt="Chaurasiya Garments Store" 
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <div className="bg-gradient-to-br from-gray-900 to-gray-700 text-white p-4 sm:p-6 rounded-2xl text-center">
            <Calendar size={28} className="mx-auto mb-2" />
            <div className="text-2xl sm:text-3xl font-bold mb-1">6+</div>
            <div className="text-gray-300 text-xs sm:text-sm">Years of Trust</div>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 sm:p-6 rounded-2xl text-center">
            <Users size={28} className="mx-auto mb-2" />
            <div className="text-2xl sm:text-3xl font-bold mb-1">10K+</div>
            <div className="text-blue-100 text-xs sm:text-sm">Happy Customers</div>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-green-800 text-white p-4 sm:p-6 rounded-2xl text-center">
            <Package size={28} className="mx-auto mb-2" />
            <div className="text-2xl sm:text-3xl font-bold mb-1">500+</div>
            <div className="text-green-100 text-xs sm:text-sm">Products Range</div>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-4 sm:p-6 rounded-2xl text-center">
            <Star size={28} className="mx-auto mb-2" />
            <div className="text-2xl sm:text-3xl font-bold mb-1">4.8★</div>
            <div className="text-purple-100 text-xs sm:text-sm">Customer Rating</div>
          </div>
        </div>
      </div>

      {/* Product Range */}
      <div className="bg-gray-50 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Collections 👔
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              From weddings to daily wear - perfect outfits for every occasion
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Wedding Collection",
                desc: "Premium sherwanis, suits and ethnic wear for weddings",
                items: ["Sherwanis", "Designer Suits", "Indo-Western"],
                icon: Sparkles,
                color: "from-red-500 to-pink-600"
              },
              {
                title: "Men's Fashion",
                desc: "Formal shirts, casual wear, party wear - everything in one place",
                items: ["Formal Shirts", "Casual T-Shirts", "Jeans & Trousers"],
                icon: ShoppingBag,
                color: "from-blue-500 to-indigo-600"
              },
              {
                title: "Women's Collection",
                desc: "Sarees, suits, kurtis and modern western wear",
                items: ["Designer Sarees", "Salwar Suits", "Kurtis & Tops"],
                icon: Heart,
                color: "from-purple-500 to-pink-600"
              },
              {
                title: "Kids Wear",
                desc: "Comfortable and stylish clothing for children",
                items: ["Party Wear", "Casual Wear", "Ethnic Sets"],
                icon: Users,
                color: "from-green-500 to-teal-600"
              },
              {
                title: "Occasion Wear",
                desc: "Perfect outfits for festivals, parties and special events",
                items: ["Festival Specials", "Party Outfits", "Traditional Wear"],
                icon: Award,
                color: "from-yellow-500 to-orange-600"
              },
              {
                title: "Daily Essentials",
                desc: "Comfortable clothing for everyday wear",
                items: ["Cotton Wear", "Casual Shirts", "Comfortable Bottoms"],
                icon: Clock,
                color: "from-gray-600 to-gray-800"
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition border border-gray-100">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                  <item.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <ul className="space-y-2">
                  {item.items.map((subItem, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                      {subItem}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision - Enhanced */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Mission & Vision 🎯
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8 sm:p-12 rounded-3xl shadow-2xl">
            <Target size={48} className="mb-6" />
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">Our Mission 🎯</h3>
            <div className="space-y-4 text-gray-200 leading-relaxed">
              <p className="text-base sm:text-lg">
                <strong className="text-white">Quality First:</strong> Ensuring premium fabric and perfect stitching in every garment
              </p>
              <p className="text-base sm:text-lg">
                <strong className="text-white">Affordable Luxury:</strong> Providing premium fashion at accessible prices for middle-class families
              </p>
              <p className="text-base sm:text-lg">
                <strong className="text-white">Customer Satisfaction:</strong> Delivering the best shopping experience to every customer
              </p>
              <p className="text-base sm:text-lg">
                <strong className="text-white">Local Support:</strong> Supporting local artisans and craftsmen to promote Indian textile heritage
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-900 p-8 sm:p-12 rounded-3xl shadow-2xl border-2 border-gray-200">
            <Eye size={48} className="mb-6 text-gray-900" />
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">Our Vision 👁️</h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="text-base sm:text-lg">
                <strong className="text-gray-900">India's #1 Trust:</strong> To become a household name synonymous with quality and trust
              </p>
              <p className="text-base sm:text-lg">
                <strong className="text-gray-900">Pan-India Presence:</strong> Reaching every city and village with our quality fashion
              </p>
              <p className="text-base sm:text-lg">
                <strong className="text-gray-900">Innovation Leader:</strong> Creating unique designs by blending traditional and modern fashion
              </p>
              <p className="text-base sm:text-lg">
                <strong className="text-gray-900">Sustainable Future:</strong> Promoting sustainable fashion through environment-friendly practices
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-50 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Chaurasiya? ⭐
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              6 years of experience and trusted by 10,000+ customers
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Premium Fabric Quality", desc: "Only the best quality fabrics - cotton, silk, linen and blends" },
              { icon: CheckCircle, title: "Perfect Fit Guarantee", desc: "Specially designed for Indian body types - comfortable and stylish" },
              { icon: Heart, title: "Affordable Pricing", desc: "Premium quality at affordable prices - no compromise on quality" },
              { icon: Truck, title: "Fast Delivery", desc: "PAN India delivery in 3-7 days - safe and secure packaging" },
              { icon: RefreshCw, title: "Easy Returns", desc: "7-day hassle-free return policy - customer satisfaction guaranteed" },
              { icon: Shield, title: "Secure Payments", desc: "100% safe transactions - UPI, cards, COD available" },
              { icon: Users, title: "Expert Guidance", desc: "Our team of fashion experts ready to help you" },
              { icon: Star, title: "Latest Trends", desc: "Regular new arrivals - always stay updated with fashion" },
              { icon: Package, title: "Wide Range", desc: "500+ products - from weddings to daily wear, everything" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                <item.icon size={32} className="text-gray-900 mb-3" />
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Founder Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Founder 👨‍💼
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg relative">
              <Quote size={40} className="text-gray-200 absolute top-4 left-4" />
              <div className="relative z-10">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6 italic">
                  "When I started Chaurasiya Garments in December 2020, I had only one vision - to provide quality clothing at affordable prices to every Indian. Today, when I see our 10,000+ happy customers, I feel we are moving in the right direction.
                </p>
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6 italic">
                  Our goal is not just business, but to build <strong>trust</strong> and <strong>relationships</strong>. Thank you for being part of our journey!" 🙏
                </p>
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-200">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                    AC
                  </div>
                  <div>
                    <p className="font-bold text-xl sm:text-2xl text-gray-900">Abhishek Chaurasiya</p>
                    <p className="text-gray-600 text-sm sm:text-base">Founder & CEO</p>
                    <p className="text-gray-500 text-xs sm:text-sm">Chaurasiya Garments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Customer Reviews ❤️
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            See what our customers say about us
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {[
            {
              text: "Bought a sherwani for my wedding - quality was top class! Everyone praised it. Price was very reasonable too.",
              name: "Rahul Sharma",
              location: "Delhi",
              rating: 5
            },
            {
              text: "Ordered online, received in 4 days. Fabric quality is amazing and fit is perfect. Highly recommended!",
              name: "Priya Singh",
              location: "Mumbai",
              rating: 5
            },
            {
              text: "Been buying from here for 6 years. Quality never disappoints. Best shop in Ghazipur!",
              name: "Amit Kumar",
              location: "Ghazipur",
              rating: 5
            },
            {
              text: "Saree collection is excellent. Both traditional and modern designs available. Prices are affordable too.",
              name: "Sunita Devi",
              location: "Varanasi",
              rating: 5
            },
            {
              text: "Formal shirts quality is premium. Perfect for office wear. Customer service is excellent too!",
              name: "Vikash Yadav",
              location: "Patna",
              rating: 5
            },
            {
              text: "Buy kids clothes from here. Comfortable and durable. Prices are lower than market rates.",
              name: "Neha Gupta",
              location: "Lucknow",
              rating: 5
            },
          ].map((review, i) => (
            <div key={i} className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic leading-relaxed text-sm sm:text-base">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">{review.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Visit Our Store 🏪
            </h2>
            <p className="text-gray-300 text-base sm:text-lg">
              Visit our store and experience quality fashion
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl text-center">
              <MapPin size={40} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Location</h3>
              <p className="text-gray-300 leading-relaxed">
                Rampur Baldhbra Jakhaniya<br />
                Ghazipur, Uttar Pradesh<br />
                India
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl text-center">
              <Phone size={40} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Call Us</h3>
              <p className="text-gray-300 leading-relaxed">
                +91 7309890876<br />
                <span className="text-sm">Mon - Sat: 10 AM - 8 PM</span>
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl text-center">
              <Mail size={40} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Email Us</h3>
              <p className="text-gray-300 leading-relaxed break-all">
                chauarsiyavivk657@gmail.com<br />
                <span className="text-sm">We reply within 24 hours</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 sm:p-12 md:p-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ready to Experience Premium Fashion? 🛍️
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Join 10,000+ happy customers who trust Chaurasiya Garments for quality and affordability. 
            Order today and experience the difference!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/products"
              className="bg-gray-900 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold hover:bg-gray-800 transition shadow-lg text-base sm:text-lg"
            >
              Shop Now 🛒
            </Link>
            <Link
              to="/contact"
              className="border-2 border-gray-900 text-gray-900 px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold hover:bg-gray-900 hover:text-white transition text-base sm:text-lg"
            >
              Contact Us 📞
            </Link>
          </div>
          <p className="mt-8 text-gray-500 text-sm">
            🎉 Special Offer: Free shipping on orders above ₹999 | 7-day easy returns
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
