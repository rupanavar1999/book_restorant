import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { IoIosLogOut, IoMdAddCircleOutline } from 'react-icons/io'
import { MdFormatListBulleted } from "react-icons/md"

const Sidebar = ({ setToken }) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    setToken("") // Clear the token
    navigate("/") // Redirect to home/login
  }

  return (
    <div className="min-h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col">
      {/* Logo/Brand Section */}
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold text-white">Ashish Dinner</h2>
        <p className="text-sm text-gray-400 mt-1">Admin Dashboard</p>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 p-4 space-y-2">
        <NavLink 
          to="/add"
          className={({ isActive }) => 
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              isActive 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`
          }
        >
          <IoMdAddCircleOutline className="text-xl" />
          <span className="font-medium">Add Menu</span>
        </NavLink>

        <NavLink 
          to="/list"
          className={({ isActive }) => 
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              isActive 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`
          }
        >
          <MdFormatListBulleted className="text-xl" />
          <span className="font-medium">Menu List</span>
        </NavLink>

        <NavLink 
          to="/table"
          className={({ isActive }) => 
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              isActive 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`
          }
        >
          <MdFormatListBulleted className="text-xl" />
          <span className="font-medium">Reservations</span>
        </NavLink>

        {/* Additional Info Section */}
        <div className="pt-8 mt-8 border-t border-gray-700">
          <h3 className="text-xs uppercase text-gray-500 font-semibold tracking-wider px-4 mb-4">
            Restaurant Info
          </h3>
          <div className="px-4 py-3 bg-gray-800 rounded-lg">
            <p className="text-sm font-medium">Open Hours</p>
            <p className="text-xs text-gray-400 mt-1">5:00 PM - 11:00 PM</p>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-700">
        <button 
          onClick={()=>setToken("")}
          className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <IoIosLogOut className="text-xl" />
          <span className="font-medium">Logout</span>
        </button>
        
        {/* User Info */}
        <div className="mt-4 flex items-center space-x-3 px-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="font-bold text-sm">A</span>
          </div>
          <div>
            <p className="text-sm font-medium">Admin</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar