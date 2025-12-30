import React, { useContext, useState, useMemo } from 'react'
import { MenuContext } from '../Context/MenuContext'
import { categoryItem } from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../App'
import { Search, Filter, Star, Clock, TrendingUp, Sparkles, ShoppingBag, ChevronRight, Loader2 } from 'lucide-react'

const Menu = () => {
    const { products, loading } = useContext(MenuContext)
    const [category, setCategory] = useState("All")
    const [searchTerm, setSearchTerm] = useState("")
    const [sortBy, setSortBy] = useState("featured")
    const [loadingStates, setLoadingStates] = useState({})

    // Get unique categories - FIXED: Show each category only once
    const getAvailableCategories = useMemo(() => {
        const categoriesSet = new Set()
        
        // Add "All" first
        categoriesSet.add("All")
        
        // Add categories from products
        products.forEach(product => {
            if (product.category) {
                categoriesSet.add(product.category)
            }
        })
        
        // Add categories from categoryItem (predefined)
        categoryItem.forEach(item => {
            if (item.category_title) {
                categoriesSet.add(item.category_title)
            }
        })
        
        // Convert Set to Array and create objects
        return Array.from(categoriesSet)
            .filter(cat => cat) // Remove any null/undefined
            .sort((a, b) => {
                // Keep "All" first
                if (a === "All") return -1
                if (b === "All") return 1
                return a.localeCompare(b)
            })
            .map(cat => ({ category_title: cat }))
    }, [products])

    // Handle book now with loading state
    const handleBookNow = async (id, name) => {
        setLoadingStates(prev => ({ ...prev, [id]: true }))
        
        try {
            const response = await axios.post(`${backendUrl}/api/reservation/create`, {
                productId: id,
            })
            
            toast.success(
                <div>
                    <p className="font-semibold">Successfully added!</p>
                    <p className="text-sm opacity-90">{name} added to your booking</p>
                </div>,
                {
                    icon: '🛒',
                    position: "bottom-right"
                }
            )
            
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add item. Please try again.",
                {
                    position: "bottom-right"
                }
            )
        } finally {
            setLoadingStates(prev => ({ ...prev, [id]: false }))
        }
    }

    // Filter and sort products
    const filteredProducts = products.filter(product => {
        const matchesCategory = category === "All" || 
            product.category?.toLowerCase() === category.toLowerCase()
        const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesCategory && matchesSearch
    })

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                return a.price - b.price
            case 'price-high':
                return b.price - a.price
            case 'popular':
                return (b.popularity || 0) - (a.popularity || 0)
            default:
                return a.featured ? -1 : 1
        }
    })

    // Stats calculation
    const stats = {
        totalItems: products.length,
        currentCategoryItems: filteredProducts.length,
        averagePrice: products.length > 0 
            ? products.reduce((sum, p) => sum + (p.price || 0), 0) / products.length 
            : 0
    }

    return (
        <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 md:py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                
                {/* Header with Hero Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center mb-4 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
                        <Sparkles className="w-4 h-4 mr-2" />
                        Fresh & Delicious
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                        Discover Our <span className="text-amber-600">Menu</span>
                    </h1>
                    
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        Savor our chef's special creations, crafted with premium ingredients and passion
                    </p>
                    
                    <div className="w-24 h-1.5 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto rounded-full"></div>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-12 bg-white rounded-2xl shadow-lg p-4 md:p-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        {/* Search Input */}
                        <div className="flex-1 w-full">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search for dishes, ingredients..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none cursor-pointer"
                            >
                                <option value="featured">Featured First</option>
                                <option value="popular">Most Popular</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                            <ChevronRight className="absolute right-4 top-1/2 transform -translate-y-1/2 rotate-90 text-gray-400 w-4 h-4" />
                        </div>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-2xl border border-amber-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-amber-500/20 rounded-lg mr-3">
                                <ShoppingBag className="w-6 h-6 text-amber-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total Items</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalItems}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-2xl border border-amber-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-amber-500/20 rounded-lg mr-3">
                                <Filter className="w-6 h-6 text-amber-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Showing</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.currentCategoryItems} items</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-2xl border border-amber-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-amber-500/20 rounded-lg mr-3">
                                <TrendingUp className="w-6 h-6 text-amber-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Avg. Price</p>
                                <p className="text-2xl font-bold text-gray-900">${stats.averagePrice.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Category Filter - FIXED: No duplicate categories */}
                <div className="mb-12">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Filter className="w-5 h-5 mr-2 text-amber-500" />
                        Categories ({getAvailableCategories.length})
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {getAvailableCategories.map((item, index) => {
                            const isSelected = category === item.category_title
                            return (
                                <button
                                    key={index}
                                    onClick={() => setCategory(item.category_title)}
                                    className={`group flex items-center px-4 py-2.5 rounded-full font-medium transition-all duration-300 ${
                                        isSelected
                                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30 transform scale-105'
                                            : 'bg-white text-gray-700 hover:bg-amber-50 shadow-md hover:shadow-lg border border-gray-200'
                                    }`}
                                >
                                    <span className="mr-2">{getCategoryEmoji(item.category_title)}</span>
                                    {item.category_title}
                                    {isSelected && (
                                        <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Menu Grid */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 text-amber-500 animate-spin mb-4" />
                        <p className="text-xl text-gray-600 font-medium">Loading delicious menu...</p>
                        <p className="text-gray-500 mt-2">Preparing the finest dishes for you</p>
                    </div>
                ) : sortedProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sortedProducts.map((product) => (
                            <div
                                key={product._id}
                                className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-amber-200"
                            >
                                {/* Featured Badge */}
                                {product.featured && (
                                    <div className="absolute top-4 left-4 z-10">
                                        <div className="flex items-center bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                                            <Star className="w-3 h-3 mr-1 fill-current" />
                                            Featured
                                        </div>
                                    </div>
                                )}

                                {/* Popularity Badge */}
                                {product.popularity > 50 && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                                            🔥 Popular
                                        </div>
                                    </div>
                                )}

                                {/* Image Container */}
                                <div className="relative h-64 md:h-72 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-700 transition-colors line-clamp-1">
                                                {product.name}
                                            </h3>
                                            {product.category && (
                                                <div className="inline-flex items-center mt-1 px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                                                    {product.category}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-2xl font-bold text-amber-600">
                                                ${product.price}
                                            </span>
                                            {product.prepTime && (
                                                <div className="flex items-center text-gray-500 text-sm mt-1">
                                                    <Clock className="w-3 h-3 mr-1" />
                                                    {product.prepTime} min
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
                                        {product.description || 'Delicious dish prepared with care and premium ingredients'}
                                    </p>

                                    {/* Rating (if available) */}
                                    {product.rating && (
                                        <div className="flex items-center mb-6">
                                            <div className="flex">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`w-4 h-4 ${
                                                            i < Math.floor(product.rating)
                                                                ? 'text-amber-500 fill-current'
                                                                : 'text-gray-300'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-sm text-gray-600 ml-2">
                                                ({product.rating.toFixed(1)})
                                            </span>
                                        </div>
                                    )}

                                    {/* Action Button */}
                                    <button
                                        onClick={() => handleBookNow(product._id, product.name)}
                                        disabled={loadingStates[product._id]}
                                        className="group/btn w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {loadingStates[product._id] ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Adding...
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingBag className="w-5 h-5 group-hover/btn:animate-bounce" />
                                                Add to Booking
                                                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-gradient-to-br from-amber-50 to-white rounded-3xl border border-amber-100">
                        <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-amber-100 rounded-full">
                            <Search className="w-12 h-12 text-amber-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            No dishes found
                        </h3>
                        <p className="text-gray-600 max-w-md mx-auto mb-8">
                            {searchTerm
                                ? `No items match "${searchTerm}" in ${category} category`
                                : `No items available in "${category}" category`}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => {
                                    setCategory("All")
                                    setSearchTerm("")
                                }}
                                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                            >
                                View All Items
                            </button>
                            <button
                                onClick={() => setSearchTerm("")}
                                className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-full border border-gray-300 hover:border-amber-500 hover:bg-amber-50 transition-all duration-300"
                            >
                                Clear Search
                            </button>
                        </div>
                    </div>
                )}

                {/* Bottom CTA */}
                {!loading && sortedProducts.length > 0 && (
                    <div className="mt-20 text-center">
                        <div className="max-w-2xl mx-auto p-8 md:p-12 bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl border border-amber-200">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                Ready to taste excellence?
                            </h3>
                            <p className="text-gray-600 mb-8">
                                Can't decide? Let our chef surprise you with a tasting menu!
                            </p>
                            <button className="group bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-4 px-10 rounded-full hover:shadow-2xl hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-1">
                                <span className="flex items-center justify-center gap-2">
                                    Book Complete Experience
                                    <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                </span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

// Helper function for category emojis
const getCategoryEmoji = (category) => {
    const emojiMap = {
        'All': '🍽️',
        'Breakfast': '🥞',
        'Lunch': '🍔',
        'Dinner': '🍝',
        'Appetizers': '🥗',
        'Drinks': '🥂',
        'Desserts': '🍰',
        'Vegetarian': '🥬',
        'Non-Vegetarian': '🥩',
        'Seafood': '🦞',
        'Italian': '🇮🇹',
        'Mexican': '🇲🇽',
        'Chinese': '🥡',
        'Indian': '🇮🇳',
        'Fast Food': '🍟',
        'Healthy': '🥑',
        'Beverages': '☕',
        'Soups': '🍲',
        'Salads': '🥙',
        'Snacks': '🍕',
        'Main Course': '🍛',
        'Sides': '🍟',
        'Specials': '⭐',
        'Chef Special': '👨‍🍳',
        'Seasonal': '🍂'
    }
    
    return emojiMap[category] || '🍽️'
}

export default Menu