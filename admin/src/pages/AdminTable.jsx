import React, { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { MdSearch, MdFilterList, MdEdit, MdDelete, MdCheckCircle, MdCancel, MdAccessTime, MdCalendarToday, MdPerson, MdPhone, MdEmail, MdPeople } from 'react-icons/md'
import { FaUserFriends, FaChair } from 'react-icons/fa'
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io'
import axios from 'axios'
import { backendUrl } from '../App'

const AdminTable = ({ token }) => {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' })
  const [selectedReservation, setSelectedReservation] = useState(null)

  // Backend API URL

  const statusOptions = [
    { value: 'all', label: 'All Status', color: 'gray' },
    { value: 'confirmed', label: 'Confirmed', color: 'green' },
    { value: 'pending', label: 'Pending', color: 'yellow' },
    { value: 'cancelled', label: 'Cancelled', color: 'red' },
    { value: 'completed', label: 'Completed', color: 'blue' }
  ]

  // Fetch reservations from MongoDB
  const fetchReservations = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${backendUrl}/api/reservation/list`);
      if(response.data.success){
        setReservations(response.data.reservations)
      }else{
        toast.error(response.data.message || "Failed to load reservations")
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching reservations:', error)
      toast.error('Failed to load reservations')
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReservations()
  }, [])

  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const sortedReservations = [...reservations].sort((a, b) => {
    if (sortConfig.key === 'date') {
      const dateA = new Date(`${a.date} ${a.time}`)
      const dateB = new Date(`${b.date} ${b.time}`)
      return sortConfig.direction === 'asc' ? dateA - dateB : dateB - dateA
    }
    if (sortConfig.key === 'guests') {
      return sortConfig.direction === 'asc' ? a.guests - b.guests : b.guests - a.guests
    }
    if (sortConfig.key === 'name') {
      return sortConfig.direction === 'asc' 
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    }
    return 0
  })

  const filteredReservations = sortedReservations.filter(reservation => {
    const matchesSearch = reservation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (reservation.phone && reservation.phone.includes(searchTerm))
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter
    const matchesDate = !dateFilter || reservation.date.slice(0,10) === dateFilter
    return matchesSearch && matchesStatus && matchesDate
  })

  const getStatusBadge = (status) => {
    const colorClasses = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800',
      completed: 'bg-blue-100 text-blue-800'
    }
    const option = statusOptions.find(opt => opt.value === status)
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClasses[status] || 'bg-gray-100 text-gray-800'}`}>
        {option?.label || status}
      </span>
    )
  }

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(`${backendUrl}/api/reservation/update/${id}`, 
        { status: newStatus },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )
      
      setReservations(prev => prev.map(res => 
        (res._id || res.id) === id ? { ...res, status: newStatus } : res
      ))
      toast.success(`Reservation status updated to ${newStatus}`)
    } catch (error) {
      console.error('Error updating status:', error)
      toast.error('Failed to update reservation status')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this reservation?')) {
      try {
        await axios.delete(`${backendUrl}/api/reservation/delete/${id}`)
        
        setReservations(prev => prev.filter(res => (res._id || res.id) !== id))
        toast.success('Reservation deleted successfully')
      } catch (error) {
        console.error('Error deleting reservation:', error)
        toast.error('Failed to delete reservation')
      }
    }
  }

  const handleAddReservation = () => {
    toast.info('Add reservation functionality would open here')
  }

  const getStats = () => {
    const today = new Date().toISOString().split('T')[0]
    return {
      total: reservations.length,
      confirmed: reservations.filter(r => r.status === 'confirmed').length,
      pending: reservations.filter(r => r.status === 'pending').length,
      today: reservations.filter(r => r.date === today).length,
      upcoming: reservations.filter(r => new Date(r.date) >= new Date(today)).length
    }
  }

  const stats = getStats()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reservations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Reservations</h1>
              <p className="text-gray-600 mt-2">Manage customer reservations and bookings</p>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={handleAddReservation}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center space-x-2"
              >
                <MdCalendarToday />
                <span>Add Reservation</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <FaUserFriends className="text-blue-500" size={24} />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Confirmed</p>
                <p className="text-2xl font-bold text-gray-800">{stats.confirmed}</p>
              </div>
              <MdCheckCircle className="text-green-500" size={24} />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-800">{stats.pending}</p>
              </div>
              <MdAccessTime className="text-yellow-500" size={24} />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today</p>
                <p className="text-2xl font-bold text-gray-800">{stats.today}</p>
              </div>
              <MdCalendarToday className="text-purple-500" size={24} />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Upcoming</p>
                <p className="text-2xl font-bold text-gray-800">{stats.upcoming}</p>
              </div>
              <FaChair className="text-indigo-500" size={24} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, phone, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <MdFilterList className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Filter */}
            <div>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Sort Button */}
            <button
              onClick={() => handleSort(sortConfig.key)}
              className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-200"
            >
              <span>Sort by {sortConfig.key === 'date' ? 'Date' : sortConfig.key === 'guests' ? 'Guests' : 'Name'}</span>
              {sortConfig.direction === 'asc' ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </button>
          </div>
        </div>

        {/* Reservations Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReservations.map((reservation) => (
                  <tr key={reservation._id || reservation.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <MdPerson className="text-blue-600" size={20} />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {reservation.name}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center space-x-1">
                              <MdPhone size={14} />
                              <span>{reservation.phone}</span>
                            </div>
                            <div className="text-sm text-gray-500 flex items-center space-x-1">
                              <MdEmail size={14} />
                              <span className="truncate max-w-xs">{reservation.email}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1 text-sm">
                        <MdCalendarToday className="text-gray-400" />
                              <span className="text-gray-900 font-medium">{new Date(reservation.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-gray-500 mt-1">
                        <MdAccessTime className="text-gray-400" />
                        <span>{reservation.time}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <MdPeople className="text-gray-400" size={16} />
                          <span className="text-sm">{reservation.guests} guests</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FaChair className="text-gray-400" size={16} />
                          <span className="text-sm">Guests: {reservation.guests}</span>
                        </div>
                        {reservation.specialRequests && (
                          <div className="text-xs text-gray-500 italic mt-2 max-w-xs">
                            "{reservation.specialRequests}"
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col space-y-2">
                        {getStatusBadge(reservation.status)}
                        <div className="flex space-x-1">
                          {reservation.status !== 'confirmed' && (
                            <button
                              onClick={() => handleStatusUpdate(reservation._id || reservation.id, 'confirmed')}
                              className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                            >
                              Confirm
                            </button>
                          )}
                          {reservation.status !== 'cancelled' && (
                            <button
                              onClick={() => handleStatusUpdate(reservation._id || reservation.id, 'cancelled')}
                              className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedReservation(reservation)}
                          className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded"
                          title="View Details"
                        >
                          <MdEdit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(reservation._id || reservation.id)}
                          className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <MdDelete size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empty State */}
        {filteredReservations.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center mt-6">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No reservations found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Reservation Details Modal */}
        {selectedReservation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Reservation Details</h3>
                  <button
                    onClick={() => setSelectedReservation(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                      <p className="mt-1 text-gray-900">{selectedReservation.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Status</label>
                      <div className="mt-1">{getStatusBadge(selectedReservation.status)}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <p className="mt-1 text-gray-900">{selectedReservation.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-gray-900">{selectedReservation.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Date</label>
                      <p className="mt-1 text-gray-900">{selectedReservation.date}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Time</label>
                      <p className="mt-1 text-gray-900">{selectedReservation.time}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Guests</label>
                      <p className="mt-1 text-gray-900">{selectedReservation.guests} people</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Table</label>
                      <p className="mt-1 text-gray-900">Table {selectedReservation.tableNumber}</p>
                    </div>
                  </div>

                  {selectedReservation.specialRequests && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Special Requests</label>
                      <p className="mt-1 text-gray-900 bg-gray-50 p-3 rounded-lg">
                        {selectedReservation.specialRequests}
                      </p>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Created At</label>
                    <p className="mt-1 text-gray-900">
                      {new Date(selectedReservation.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-3">
                  <button
                    onClick={() => setSelectedReservation(null)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      toast.info('Edit functionality would open here')
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Edit Reservation
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminTable