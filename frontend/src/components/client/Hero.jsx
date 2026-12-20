import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

import Banner1 from '../../assets/Banner/Banner1.webp';
import Banner2 from '../../assets/Banner/Banner2.webp';
import Banner3 from '../../assets/Banner/Banner3.webp';
import Banner4 from '../../assets/Banner/Banner4.webp';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { settings } = useSettings();

    // Banner slides with different content for each
    const slides = [
        {
            image: Banner1,
            title: "Building Trust,",
            subtitle: "Layer by Layer!",
            description: "Find Your Dream Space with Shri Siddhivinayak",
            tagline: "Discover premium plots, luxurious houses, and modern flats tailored to your lifestyle."
        },
        {
            image: Banner2,
            title: "Premium Plots",
            subtitle: "Ready to Build!",
            description: "NA Sanctioned & Vastu Compliant",
            tagline: "Clear title plots in prime locations with all necessary approvals and modern amenities."
        },
        {
            image: Banner3,
            title: "Luxury Living",
            subtitle: "Your Dream Home Awaits!",
            description: "Modern Houses & Elegant Flats",
            tagline: "Experience sophisticated living spaces designed with attention to every detail."
        },
        {
            image: Banner4,
            title: "Quality Construction",
            subtitle: "Excellence Guaranteed!",
            description: "Professional Development & Timely Delivery",
            tagline: "Your trusted partner for seamless property development and superior craftsmanship."
        }
    ];

    // Background slideshow effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // 5 seconds instead of 2.5 for smoother reading
        return () => clearInterval(interval);
    }, [slides.length]);

    // Navigation handlers
    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="animate-fadeIn relative w-full bg-slate-950 overflow-hidden min-h-[580px] md:min-h-[680px] lg:min-h-[740px]" style={{ aspectRatio: 'auto', height: 'auto' }}>
            <style dangerouslySetInnerHTML={{
                __html: `
                    @media (min-width: 768px) {
                        #home-hero { aspect-ratio: 16/10; }
                    }
                    @media (min-width: 1024px) {
                        #home-hero { aspect-ratio: 21/10; }
                    }
                `
            }} />
            
            <section id="home-hero" className="absolute inset-0 w-full h-full">
                {/* Animated Background Slideshow */}
                <div className="absolute inset-0 z-0 bg-slate-900">
                    {slides.map((slide, index) => (
                         <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-1000 ${
                                currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
                            }`}
                        >
                            <img 
                                src={slide.image} 
                                className="w-full h-full object-cover" 
                                alt={`Banner ${index + 1}`}
                                style={{
                                    animation: currentSlide === index ? 'zoomSlow 25s ease-in-out forwards' : 'none',
                                    transformOrigin: 'center center'
                                }}
                            />
                        </div>
                    ))}
                    {/* Grand UI Gradient overlays for blending */}
                    <div className="absolute inset-0 z-20 bg-linear-to-r from-slate-950/90 via-slate-900/60 to-transparent"></div>
                    <div className="absolute inset-0 z-20 bg-linear-to-t from-slate-950/80 via-transparent to-slate-900/30"></div>
                </div>

                {/* Navigation Arrows */}
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-30 flex gap-3">
                    <button 
                        onClick={prevSlide}
                        className="p-3 bg-white/10 hover:bg-yellow-500 backdrop-blur-md border border-white/20 rounded-full transition-all duration-300 group"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="w-6 h-6 text-white group-hover:text-slate-900" />
                    </button>
                    <button 
                        onClick={nextSlide}
                        className="p-3 bg-white/10 hover:bg-yellow-500 backdrop-blur-md border border-white/20 rounded-full transition-all duration-300 group"
                        aria-label="Next slide"
                    >
                        <ChevronRight className="w-6 h-6 text-white group-hover:text-slate-900" />
                    </button>
                </div>

                {/* Dynamic Animated Content */}
                <div className="absolute inset-0 z-30 flex items-center">
                    <div className="text-left px-6 md:px-16 lg:px-24 max-w-full md:max-w-4xl flex flex-col items-start w-full">
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                className={`transition-all duration-1000 ease-in-out w-full origin-left ${
                                    currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute pointer-events-none'
                                }`}
                            >
                                <div className="mb-3 md:mb-5 transition-all duration-1000 ease-out" style={{ transitionDelay: currentSlide === index ? '100ms' : '0ms' }}>
                                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight drop-shadow-md">
                                        {slide.title}
                                    </h1>
                                </div>
                                <div className="mb-5 md:mb-8 transition-all duration-1000 ease-out" style={{ transitionDelay: currentSlide === index ? '200ms' : '0ms' }}>
                                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                                        <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-300 via-yellow-400 to-yellow-500 drop-shadow-xl inline-block -mt-2">
                                            {slide.subtitle}
                                        </span>
                                    </h1>
                                </div>
                                <div className="transition-all duration-1000 ease-out" style={{ transitionDelay: currentSlide === index ? '300ms' : '0ms' }}>
                                    <p className="text-lg md:text-2xl lg:text-3xl mb-3 font-semibold text-slate-100 drop-shadow-sm">
                                        {slide.description}
                                    </p>
                                    <p className="text-sm md:text-lg lg:text-xl mb-8 max-w-full md:max-w-2xl text-slate-300 font-medium">
                                        {slide.tagline}
                                    </p>
                                </div>
                                <div className="transition-all duration-1000 ease-out" style={{ transitionDelay: currentSlide === index ? '400ms' : '0ms' }}>
                                    <a href={`tel:${settings.phoneNumber || '+91 95035 82424'}`} className="inline-flex items-center gap-4 bg-white/10 hover:bg-yellow-500 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 md:py-4 transition-all duration-300 group shadow-lg shadow-black/20">
                                        <div className="w-10 h-10 rounded-full bg-yellow-500 text-slate-900 group-hover:bg-slate-900 group-hover:text-yellow-400 flex items-center justify-center transition-colors">
                                           <Phone className="w-5 h-5" />
                                        </div>
                                        <div className="text-left pr-4">
                                            <p className="text-slate-300 text-[10px] md:text-xs uppercase tracking-widest font-bold group-hover:text-slate-800 transition-colors">Call Now</p>
                                            <p className="text-white text-base md:text-xl font-bold group-hover:text-slate-900 transition-colors">
                                                {settings.phoneNumber || '+91 95035 82424'}
                                            </p>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progressive Slide Indicators */}
                <div className="absolute bottom-6 md:bottom-10 left-6 md:left-16 lg:left-24 z-30 flex gap-2 sm:gap-3 items-center">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`relative h-1.5 md:h-2 rounded-full overflow-hidden transition-all duration-500 cursor-pointer ${
                                currentSlide === index 
                                    ? 'w-12 md:w-20 bg-white/30' 
                                    : 'w-2 md:w-3 bg-white/50 hover:bg-white/80'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        >
                            {currentSlide === index && (
                                <div 
                                    className="absolute top-0 left-0 h-full bg-yellow-400"
                                    style={{
                                        width: '100%',
                                        animation: 'fillProgress 5s linear forwards'
                                    }}
                                />
                            )}
                        </button>
                    ))}
                    <style dangerouslySetInnerHTML={{
                        __html: `
                            @keyframes fillProgress {
                                from { width: 0%; }
                                to { width: 100%; }
                            }
                            @keyframes zoomSlow {
                                0% { transform: scale(1); }
                                100% { transform: scale(1.15); }
                            }
                        `
                    }} />
                </div>
            </section>
        </div>
    );
};

export default Hero;