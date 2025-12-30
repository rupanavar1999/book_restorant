import React, { useState, useEffect } from 'react';
import { ChevronDown, Calendar, Clock, Users, ArrowRight, Play } from 'lucide-react';
import bgImage from '../assets/hero.jpg';
import line from '../assets/line2.png';
import Navbar from './Navbar';

const Hero = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentText, setCurrentText] = useState(0);

  const taglines = [
    "Where Delight Meets Perfection",
    "Culinary Excellence Awaits",
    "A Symphony of Flavors",
    "Fine Dining Redefined"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [taglines.length]);

  const handleBookTable = () => {
    // Smooth scroll to reservation section or open booking modal
    const reservationSection = document.getElementById('reservation');
    if (reservationSection) {
      reservationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section 
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.3)), url(${bgImage})`,
        }}
      >
        {/* Animated Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-amber-400/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
          <Navbar />
        </div>

        {/* Hero Content */}
        <div className="relative z-30 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            {/* Decorative Elements */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <img 
                  src={line} 
                  alt="decorative line" 
                  className="w-24 sm:w-32 md:w-40 opacity-90 animate-pulse-slow"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-amber-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Animated Tagline */}
            <div className="h-12 md:h-16 mb-6 overflow-hidden">
              <div className="relative h-full">
                {taglines.map((tagline, index) => (
                  <h2
                    key={tagline}
                    className={`absolute inset-0 text-lg sm:text-xl md:text-2xl font-light tracking-[0.2em] uppercase text-white/90 transition-all duration-500 ${
                      currentText === index 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 -translate-y-4'
                    }`}
                  >
                    {tagline}
                  </h2>
                ))}
              </div>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-tight">
              <span className="text-white">Ashish</span>
              <span className="text-amber-500 ml-2 sm:ml-4">Dinner</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 md:mb-12 px-4 leading-relaxed">
              Experience culinary artistry at its finest. Our master chefs craft unforgettable dining 
              moments with locally sourced ingredients and innovative techniques.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-12 md:mb-16">
              <button
                onClick={handleBookTable}
                className="group relative overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold py-3 px-8 sm:py-4 sm:px-10 rounded-full hover:shadow-2xl hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-1"
              >
                <span className="flex items-center justify-center gap-2 relative z-10">
                  <Calendar className="w-5 h-5" />
                  Book A Table
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

              <button className="group border-2 border-white/30 text-white font-semibold py-3 px-8 sm:py-4 sm:px-10 rounded-full hover:border-amber-500 hover:bg-white/10 backdrop-blur-sm transition-all duration-300">
                <span className="flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  Watch Story
                </span>
              </button>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto mb-8">
              {[
                { icon: <Clock />, label: "Open Hours", value: "11AM - 10PM" },
                { icon: <Users />, label: "Capacity", value: "120 Seats" },
                { icon: <Calendar />, label: "Reservation", value: "Online Booking" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 hover:border-amber-500/50 hover:bg-white/15 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-center gap-3">
                    <div className="p-2 bg-amber-500/20 rounded-lg group-hover:bg-amber-500/30 transition-colors">
                      <div className="text-amber-400 group-hover:text-amber-300">
                        {item.icon}
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="text-sm text-gray-400">{item.label}</div>
                      <div className="text-white font-semibold">{item.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce"
          aria-label="Scroll down"
        >
          <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
            <ChevronDown className="w-6 h-6 text-white" />
          </div>
        </button>
      </section>
    </>
  );
};

export default Hero;