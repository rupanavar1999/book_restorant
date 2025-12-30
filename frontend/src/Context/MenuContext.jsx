import { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

export const backendUrl = "http://localhost:4000"
 
export const MenuContext = createContext()

const MenuContextProvider = ({children}) =>{

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    const getProductData = async () =>{
        try{
            setLoading(true)
            const response = await axios.get(`${backendUrl}/api/product/list`)
            if (response.data.success && response.data.products) {
                // Filter only available products (or show all if availability is undefined)
                const availableProducts = response.data.products.filter(
                    product => product.availability !== false
                )
                setProducts(availableProducts)
                if (availableProducts.length === 0) {
                    console.log("No products found in database")
                }
            } else {
                console.error("API response error:", response.data)
                setProducts([])
                if (response.data.message) {
                    toast.error(response.data.message)
                }
            }
        }catch(error){
            console.error("Error fetching products:", error)
            setProducts([])
            toast.error("Failed to load menu. Please check if the server is running.")
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        getProductData()
    },[])

    return(
        <MenuContext.Provider value={{products, loading, getProductData}}>{children}</MenuContext.Provider>
    )
}

export default MenuContextProvider