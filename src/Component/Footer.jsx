import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Heart,
  CreditCard,
  Truck,
  RefreshCw,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 text-center sm:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start">
            <Link to="/">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
                CHAURASIYA
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xs">
              Defined by quality, inspired by tradition & crafted for modern India.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white hover:text-gray-900 flex items-center justify-center transition"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="font-semibold text-white mb-4 text-base">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/shop/mens-wear" className="hover:text-white transition">
                  Men's Wear
                </Link>
              </li>
              <li>
                <Link to="/shop/womens-wear" className="hover:text-white transition">
                  Women's Wear
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop/occasion-wear" className="hover:text-white transition">
                  Occasion Wear
                </Link>
              </li>
              <li>
                <Link to="/shop/best-sellers" className="hover:text-white transition">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="font-semibold text-white mb-4 text-base">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-white transition">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-white transition">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white transition">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="hover:text-white transition">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="font-semibold text-white mb-4 text-base">Contact</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2 justify-center sm:justify-start">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <p className="text-center sm:text-left">Rampur Baldhbra Jakhaniya, Ghazipur, UP</p>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Phone size={16} className="flex-shrink-0" />
                <p>+91 7309890876</p>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Mail size={16} className="flex-shrink-0" />
                <p className="break-all">chauarsiyavivk657@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-gray-800 mb-8">
          {[
            { icon: Truck, title: "Free Shipping", sub: "Above ₹999" },
            { icon: RefreshCw, title: "7 Days Return", sub: "Easy Exchange" },
            { icon: CreditCard, title: "Secure Payment", sub: "Encrypted" },
            { icon: Heart, title: "Made in India", sub: "Local Craft" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <item.icon size={24} className="mb-2 text-gray-400" />
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="text-xs text-gray-500">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center gap-6 text-sm text-gray-400">
          <div className="text-center">
            © {currentYear}{" "}
            <span className="font-semibold text-white">
              CHAURASIYA GARMENTS
            </span>
            . All Rights Reserved.
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition">
              Terms
            </Link>
            <Link to="/cookies" className="hover:text-white transition">
              Cookies
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {["VISA", "MASTERCARD", "UPI", "PAYTM"].map((pay, i) => (
              <div
                key={i}
                className="px-3 py-1 bg-white/10 rounded text-xs font-semibold"
              >
                {pay}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
