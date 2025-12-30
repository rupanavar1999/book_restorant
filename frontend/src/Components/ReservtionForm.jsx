import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { backendUrl } from '../App';

const ReservationForm = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "1",
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${backendUrl}/api/reservation/create`, formData);
      if (response.data.success) {
        toast.success("Reservation created successfully")
      } else {
        toast.error(response.data.message || "Could not create reservation")
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "1",
      })

    } catch (error) {
      console.log(error)
      toast.error("Something went wrong, please try again")
    }

  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const timeSlot = () => {
    const slots = [];
    for (let hour = 9; hour < 21; hour++) {
      const startHour = hour % 12 === 0 ? 12 : hour % 12;
      const startPeriod = hour < 12 ? "AM" : "PM"

      const endHour = (hour + 1) % 12 === 0 ? 12 : (hour + 1)
      const endPeriod = hour + 1 < 12 ? "AM" : "PM"

      slots.push(`${startHour} : 00 ${startPeriod} - ${endHour} : 00 ${endPeriod}`)
    }
    return slots
  }



  return (
    <div className=" bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 lg:p-12">
            <h2 className="text-orange-500 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2">
              Online Reservation
            </h2>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
              Dine With Us - <span className="text-orange-500">Reserve Now</span>
            </h1>

            <div className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 outline-none"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  name="phone"
                  value={formData.phone} onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 outline-none"
                />
              </div>

              {/* Date and Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Reservation Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reservation Date
                  </label>
                  <input
                    type="date"
                    required
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border text-gray-700  border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 outline-none"
                  />
                </div>

                {/* Reservation Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reservation Time
                  </label>
                  <select name="time" value={formData.time} onChange={handleChange} className="w-full text-gray-700 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 outline-none">
                    <option value="">Select Time</option>
                    {timeSlot().map((slot, index) => (
                      <option key={index} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Number of Guests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Guests
                </label>
                <select name="guests" value={formData.guests} onChange={handleChange} className="w-full text-gray-700 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 outline-none">
                  {[...Array(10).keys()].map((i) => (
                    <option key={i + 1} value={i + 1}>{i + 1} Guest(s)</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Book Now
            </button>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Address</h3>
              <p className="text-gray-600">Navi Mumbai Kalamboli 410218</p>
            </div>

            {/* Call Us */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:shadow-2xl transition-shadow duration-300">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Call Us</p>
              <h3 className="text-2xl font-bold text-orange-500">+91 9999999999</h3>
            </div>

            {/* Open Time */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Open Time</h3>
              <p className="text-gray-600 mb-1">Mon - Fri: 11:00 AM - 10:00 PM</p>
              <p className="text-gray-600">Sat - Sun: 09:00 AM - 10:00 PM</p>
            </div>

            {/* Stay Connected */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Stay Connected</h3>
              <div className="flex gap-4">
                <button className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110">
                  <FaFacebook size={24} />
                </button>
                <button className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110">
                  <FaInstagram size={24} />
                </button>
                <button className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110">
                  <FaWhatsapp size={24} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ReservationForm