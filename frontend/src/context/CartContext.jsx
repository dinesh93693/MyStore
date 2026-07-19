import React, { createContext, useContext, useState,useEffect } from "react";
import {authFetch,getAccessToken} from '../util/auth'
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const BASEURL=import.meta.env.VITE_DJANGO_BASE_URL;
  const [cartItems, setCartItems] = useState([]);
  const [total,setTotal]=useState(0)
  //fetch cart from backend
  const fetchCart=async()=>{
    try{
      const res=await authFetch(`${BASEURL}/api/cart/`)
      {
        const data=await res.json()
        setCartItems(data.items ||[])
        setTotal(data.total||0)

      }
    }
    catch (error){
        console.error("Failed to fetch Cart:",error);  
    }
  }
  useEffect(()=>{
    fetchCart()
  },[])

  // Add product to cart
  const addToCart = async(productId) => {
    try {
      await authFetch(`${BASEURL}/api/cart/add/`,{
        method:"POST",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify({product_id:productId})
      })
      fetchCart()
      
    } catch (error) {
      console.error("Error adding to cart",error)
    }
  }


  // Remove product from cart
  const removeFromCart = async(itemid) => {
    try {
      await authFetch(`${BASEURL}/api/cart/remove/`,{
        method:"POST",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify({item_id:itemid})
      })
      fetchCart()
      
    } catch (error) {
        console.error("Error removing from cart",error)
    }
    
  };

  // Update quantity
  const updateQuantity = async(itemid, quantity) => {
    if (quantity<1){
      await removeFromCart(itemid)
      return;
    }
   try {
    await authFetch(`${BASEURL}/api/cart/update/`,{
        method:"POST",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify({item_id:itemid,quantity})
      })
      fetchCart()
    
   } catch (error) {
    console.error("failed updating from cart",error)
    }
   }

   const clearCart=()=>{
    setCartItems([])
    setTotal(0)
   }
    return (
    <CartContext.Provider
      value={{ cartItems,total, addToCart, removeFromCart, updateQuantity,clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
  };
export const useCart = () => useContext(CartContext);