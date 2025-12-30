import React from 'react'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Update on Latest Offers</h2>
          <p className="text-gray-400 mb-6">Subscribe to our newsletter and stay updated</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter Email Address" 
              className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-orange-500 text-white placeholder-gray-500"
            />
            <button className="w-full sm:w-auto px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-lg font-semibold transition duration-300">
              Join Now
            </button>
          </div>
        </div>

        {/* Social Media & Navigation Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Social Media */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-4">Social Media</h2>
            <div className="flex justify-center md:justify-start gap-6 text-3xl">
              <FaFacebook className="hover:text-blue-500 cursor-pointer transition duration-300" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer transition duration-300" />
              <FaYoutube className="hover:text-red-500 cursor-pointer transition duration-300" />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="text-center md:text-right">
            <ul className="flex flex-col sm:flex-row justify-center md:justify-end gap-6 text-lg">
              <li className="hover:text-orange-500 cursor-pointer transition duration-300">Home</li>
              <li className="hover:text-orange-500 cursor-pointer transition duration-300">Menu</li>
              <li className="hover:text-orange-500 cursor-pointer transition duration-300">Reservation</li>
              <li className="hover:text-orange-500 cursor-pointer transition duration-300">Contact</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-center text-gray-400 border-t border-gray-800 pt-8">
          2025 © Ashish All Rights Reserved
        </p>
      </div>
    </div>
  )
}

export default Footer