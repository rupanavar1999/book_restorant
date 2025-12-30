import React, { useState } from 'react';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Reservation', href: '#reservation' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const contactInfo = [
    { icon: <Phone size={16} />, text: '+1 (555) 123-4567' },
    { icon: <Clock size={16} />, text: 'Mon-Sun: 11AM - 10PM' },
    { icon: <MapPin size={16} />, text: '123 Gourmet Street' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-gray-900/95 backdrop-blur-sm shadow-lg border-b border-amber-500/20">
      {/* Top Contact Bar */}
      <div className="hidden md:block bg-amber-600 text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <button className="hover:text-gray-200 transition-colors">Order Online</button>
            <span className="text-gray-300">|</span>
            <button className="hover:text-gray-200 transition-colors">Gift Cards</button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="h-12 w-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">AD</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Ashish<span className="text-amber-500">Dinner</span>
              </h1>
              <p className="text-amber-300 text-xs md:text-sm">Fine Dining Experience</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setActiveItem(item.name)}
                    className={`relative py-2 px-1 font-semibold text-lg transition-colors duration-300 ${
                      activeItem === item.name
                        ? 'text-amber-500'
                        : 'text-white hover:text-amber-400'
                    }`}
                  >
                    {item.name}
                    {activeItem === item.name && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 rounded-full"></span>
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button className="bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold py-3 px-6 rounded-full hover:from-amber-700 hover:to-amber-800 transition-all duration-300 shadow-lg hover:shadow-amber-500/25 hover:scale-105">
              Book Table
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-800 shadow-xl">
            <div className="container mx-auto px-4 py-6">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveItem(item.name);
                        setIsOpen(false);
                      }}
                      className={`block py-3 px-4 rounded-lg text-lg font-semibold transition-colors ${
                        activeItem === item.name
                          ? 'bg-amber-600 text-white'
                          : 'text-white hover:bg-gray-800'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
                <li className="pt-4 border-t border-gray-800">
                  <button className="w-full bg-amber-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-amber-700 transition-colors">
                    Book Table
                  </button>
                </li>
              </ul>

              {/* Mobile Contact Info */}
              <div className="mt-6 pt-6 border-t border-gray-800 space-y-3">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 text-gray-300">
                    {item.icon}
                    <span className="text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;