import React, { useState } from 'react';
import { Coffee, Utensils, Wine } from 'lucide-react';
import img1 from '../assets/break.jpg';
import img2 from '../assets/app.jpg';
import img3 from '../assets/serv3.jpg';
import line from '../assets/line2.png';

const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      id: 1,
      title: "Breakfast",
      icon: <Coffee className="w-8 h-8" />,
      description: "Start your day with our gourmet breakfast selection featuring fresh pastries, organic eggs, artisanal coffee, and seasonal fruits. Perfect for a healthy morning boost.",
      image: img1,
      reverse: false,
      features: ["Fresh Ingredients", "Artisanal Coffee", "Healthy Options", "Seasonal Menu"]
    },
    {
      id: 2,
      title: "Drinks",
      icon: <Wine className="w-8 h-8" />,
      description: "Explore our curated collection of fine wines, craft cocktails, and premium spirits. Our expert mixologists create unique beverages for every occasion.",
      image: img3,
      reverse: true,
      features: ["Craft Cocktails", "Fine Wines", "Premium Spirits", "Mocktails"]
    },
    {
      id: 3,
      title: "Appetizers",
      icon: <Utensils className="w-8 h-8" />,
      description: "Delight in our selection of handcrafted appetizers made with locally sourced ingredients. Perfect for sharing or starting your culinary journey.",
      image: img2,
      reverse: false,
      features: ["Local Ingredients", "Shareable Plates", "Chef's Specials", "Vegetarian Options"]
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="w-16 h-px bg-amber-500 mr-4"></div>
            <span className="text-amber-500 font-semibold tracking-widest text-sm uppercase">
              Our Services
            </span>
            <div className="w-16 h-px bg-amber-500 ml-4"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Culinary <span className="text-amber-500">Experiences</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Discover our premium dining services crafted with passion and perfection
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-20 md:space-y-24">
          {services.map((service) => (
            <div
              key={service.id}
              className={`flex flex-col ${
                service.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
              } items-center gap-8 md:gap-12`}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Image Container */}
              <div className="w-full md:w-1/2 relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 md:h-96 object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-6 left-6 bg-amber-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    Featured
                  </div>
                </div>
                
                {/* Decorative Element */}
                <div className={`absolute -z-10 w-32 h-32 bg-amber-500/10 rounded-full blur-xl ${
                  service.reverse ? '-bottom-8 -left-8' : '-bottom-8 -right-8'
                }`}></div>
              </div>

              {/* Content Container */}
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-amber-500/20 rounded-2xl">
                    <div className="text-amber-500">
                      {service.icon}
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src={line} 
                      alt="decorative line" 
                      className="w-32 -mb-4"
                    />
                    <h3 className="text-3xl md:text-4xl font-bold text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="grid grid-cols-2 gap-3 mb-10">
                  {service.features.map((feature, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 text-gray-300"
                    >
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="group relative overflow-hidden bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold py-3 px-8 rounded-full hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-1">
                  <span className="relative z-10">View {service.title} Menu</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-800 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>

                {/* Stats */}
                <div className="flex items-center gap-8 mt-12 pt-8 border-t border-gray-800">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500">50+</div>
                    <div className="text-sm text-gray-400">Menu Items</div>
                  </div>
                  <div className="h-8 w-px bg-gray-800"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500">4.9</div>
                    <div className="text-sm text-gray-400">Customer Rating</div>
                  </div>
                  <div className="h-8 w-px bg-gray-800"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500">24/7</div>
                    <div className="text-sm text-gray-400">Available</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="max-w-3xl mx-auto p-8 md:p-12 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl border border-gray-800">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Experience Excellence?
            </h3>
            <p className="text-gray-400 mb-8">
              Book your table now and enjoy a memorable dining experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-amber-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-amber-700 transition-colors duration-300">
                Make Reservation
              </button>
              <button className="border border-amber-500 text-amber-500 font-semibold py-3 px-8 rounded-full hover:bg-amber-500/10 transition-colors duration-300">
                View Full Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;