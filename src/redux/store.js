import { configureStore } from "@reduxjs/toolkit";
import authReducer from './authSlice'
import cartReducer from './cartSlice'
import wishlistReducer from './wishlistSlice'

export const store=configureStore({
    reducer:{
        auth:authReducer,
        cart:cartReducer,
        wishlist:wishlistReducer,
    },
})

store.subscribe(()=>{
    const cartItems =store.getState().cart.items

    localStorage.setItem('cart',JSON.stringify(cartItems))

   const wishlistItems = store.getState().wishlist.items
   
   localStorage.setItem('wishlist', JSON.stringify(wishlistItems)) 
})