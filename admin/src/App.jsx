import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import AdminTable from './pages/AdminTable'
import { ToastContainer } from 'react-toastify'
import AddMenu from './pages/AddMenu'
import ListMenu from './pages/ListMenu'
import 'react-toastify/dist/ReactToastify.css'

export const backendUrl = "http://localhost:4000"

const App = () => {
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || ""
  })

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  const handleLogout = () => {
    setToken("")
  }

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar setToken={setToken} />
          <div className="flex-1 p-8 overflow-auto">
            <Routes>
              <Route path="/add" element={<AddMenu token={token} />} />
              <Route path="/list" element={<ListMenu token={token} />} />
              <Route path="/table" element={<AdminTable token={token} />} />
              {/* Add a default route or redirect */}
              <Route path="*" element={<AddMenu token={token} />} />
            </Routes>
          </div>
        </div>
      )}
    </div>
  )
}

export default App