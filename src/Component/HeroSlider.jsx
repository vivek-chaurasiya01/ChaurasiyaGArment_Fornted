
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import { sliderAPI } from '../apiService';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSlider = () => {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSliders();
    }, []);

    const fetchSliders = async () => {
        try {
            const result = await sliderAPI.getSliders();
            if (result.success) {
                setSlides(result.data.filter(slide => slide.isActive));
            }
        } catch (error) {
            console.error('Error fetching sliders:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="h-[55vh] md:h-[70vh] lg:h-[85vh] bg-gray-200 animate-pulse"></div>;
    }

    if (slides.length === 0) {
        return null;
    }

    return (
        <div className="w-full relative group shadow-2xl rounded-b-[2rem] overflow-hidden">
            {/* Responsive Height: 50vh mobile, 70vh tablet, 85vh desktop */}
            <div className="h-[55vh] md:h-[70vh] lg:h-[85vh]">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay, EffectFade]}
                    effect={'fade'}
                    speed={1000}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                    navigation={true}
                    className="mySwiper w-full h-full"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide._id}>
                            <div className="relative w-full h-full overflow-hidden">
                                {/* Image with Zoom Animation */}
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="w-full h-full object-cover transform scale-100 animate-zoom"
                                    loading="lazy"
                                />

                                {/* Modern Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center">
                                    <div className="container mx-auto px-6 md:px-12 lg:px-20">
                                        <div className="max-w-xl text-white">

                                            {/* Animated Title */}
                                            <h2 className="animate-title text-5xl md:text-6xl lg:text-8xl font-black leading-[1.1] mb-6 tracking-tight">
                                                {slide.title.split(' ')[0]}
                                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 block">
                                                    {slide.title.split(' ').slice(1).join(' ')}
                                                </span>
                                            </h2>

                                            {/* Animated Link */}
                                            <Link to={slide.link || "/products"} className="animate-button group relative inline-flex px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/30">
                                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-rose-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                <span className="relative flex items-center group-hover:text-white transition-colors duration-300">
                                                    Shop Collection
                                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                                </span>
                                            </Link>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Custom styles for Swiper navigation buttons */}
            <style>{`
        .swiper-button-next, .swiper-button-prev {
          color: white;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          width: 56px;
          height: 56px;
          border-radius: 50%;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0; /* Hiding initially, shown on group hover */
          transform: scale(0.8);
        }
        
        /* Show buttons on hover for desktop */
        .group:hover .swiper-button-next,
        .group:hover .swiper-button-prev {
          opacity: 1;
          transform: scale(1);
        }

        .swiper-button-next:hover, .swiper-button-prev:hover {
          background: white;
          color: black;
          transform: scale(1.1);
          border-color: white;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
        }

        .swiper-button-next::after, .swiper-button-prev::after {
          font-size: 20px;
          font-weight: bold;
        }

        .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(255,255,255,0.5);
          opacity: 1;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background: #ff4757;
          width: 32px;
          border-radius: 6px;
        }
      `}</style>
        </div>
    );
};

export default HeroSlider;
