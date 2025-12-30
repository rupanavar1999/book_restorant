import {ToastContainer} from 'react-toastify'
import './index.css'
import Hero from './Components/Hero'
import Services from './Components/Services'
import Menu from './Components/Menu'
import ReservtionForm from './Components/ReservtionForm'
import Footer from './Components/Footer'

export const backendUrl = "http://localhost:4000"

function App() {
 

  return (
  <div>
    <ToastContainer/>
    <Hero/>
    <Services/>
    <Menu/>
    <ReservtionForm/>
    <Footer/>
  </div>
  )
}

export default App
