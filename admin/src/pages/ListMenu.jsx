import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  MdEdit, MdDelete, MdSearch, MdFilterList, MdFastfood,
  MdLocalOffer, MdCategory
} from 'react-icons/md';
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io';
import { backendUrl } from '../App';

const ListMenu = ({ token }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  const categories = ['all', 'starters', 'main', 'desserts', 'drinks', 'specials'];

  // 🔥 FETCH PRODUCTS FROM BACKEND
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/product/list`);
        const data = await res.json();

        if (data.success) {
          setMenuItems(data.products);
        } else {
          toast.error("Failed to load menu items");
        }

        setLoading(false);

      } catch (error) {
        toast.error("API error loading menu items");
      }
    };

    fetchProducts();
  }, []);

  // 🔥 SORTING
  const handleSort = (key) => {
    const direction =
      sortConfig.key === key && sortConfig.direction === 'asc'
        ? 'desc'
        : 'asc';

    setSortConfig({ key, direction });
  };

  const sortedItems = [...menuItems].sort((a, b) => {
    if (sortConfig.key === 'price') {
      return sortConfig.direction === 'asc' ? a.price - b.price : b.price - a.price;
    }
    if (sortConfig.key === 'name') {
      return sortConfig.direction === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    }
    return 0;
  });

  // 🔥 SEARCH + FILTER
  const filteredItems = sortedItems.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // 🔥 DELETE PRODUCT
  const handleDelete = async (_id) => {
    if (!window.confirm("Delete this item?")) return;

    try {
      const res = await fetch(`${backendUrl}/api/product/remove`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          token
        },
        body: JSON.stringify({ _id })
      });

      const data = await res.json();

      if (data.success) {
        setMenuItems(prev => prev.filter(item => item._id !== _id));
        toast.success("Menu item deleted");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  // 🔥 UPDATE AVAILABILITY
  const toggleAvailability = async (_id, current) => {
    try {
      const res = await fetch(`${backendUrl}/api/product/availability/${_id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          token
        },
        body: JSON.stringify({ availability: !current })
      });

      const data = await res.json();

      if (data.success) {
        setMenuItems(prev =>
          prev.map(item =>
            item._id === _id ? { ...item, availability: !current } : item
          )
        );
        toast.success("Availability updated");
      } else {
        toast.error("Failed to update");
      }
    } catch {
      toast.error("Error updating availability");
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'starters': return '🥗';
      case 'main': return '🍛';
      case 'desserts': return '🍰';
      case 'drinks': return '🥤';
      case 'specials': return '⭐';
      default: return '🍽️';
    }
  };

  // 🔥 LOADING SCREEN
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-b-2 border-blue-600 rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading menu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* 🔍 FILTER + SEARCH */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className="relative">
              <MdSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search dishes..."
                className="pl-10 w-full border rounded-lg p-2"
              />
            </div>

            <div className="relative">
              <MdFilterList className="absolute left-3 top-3 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="pl-10 w-full border rounded-lg p-2"
              >
                <option value="all">All Categories</option>
                <option value="starters">Starters</option>
                <option value="main">Main</option>
                <option value="desserts">Desserts</option>
                <option value="drinks">Drinks</option>
                <option value="specials">Specials</option>
              </select>
            </div>

            <button
              onClick={() => handleSort(sortConfig.key === 'price' ? 'name' : 'price')}
              className="border rounded-lg p-2 flex items-center justify-center"
            >
              Sort: {sortConfig.key} {sortConfig.direction}
              {sortConfig.direction === 'asc' ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </button>
          </div>
        </div>

        {/* GRID LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item._id} className="bg-white shadow rounded-xl overflow-hidden">
              <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />

              <div className="p-4">
                <div className="flex justify-between">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <span className="text-sm">${item.price}</span>
                </div>

                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{item.description}</p>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => toggleAvailability(item._id, item.availability)}
                    className={`px-3 py-1 text-sm rounded-full ${item.availability ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}
                  >
                    {item.availability ? "Available" : "Unavailable"}
                  </button>

                  <div className="flex space-x-3">
                    <button onClick={() => toast.info("Edit feature coming soon")}>
                      <MdEdit className="text-blue-600" />
                    </button>

                    <button onClick={() => handleDelete(item._id)}>
                      <MdDelete className="text-red-600" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ListMenu;
