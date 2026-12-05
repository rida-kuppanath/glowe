import { configureStore } from "@reduxjs/toolkit";
import authReducer from './authSlice'
import cartReducer from './cartSlice'

export const store=configureStore({
    reducer:{
        auth:authReducer,
        cart:cartReducer,
    },
})

store.subscribe(()=>{
    const cartItems =store.getState().cart.items

    localStorage.setItem('cart',JSON.stringify(cartItems))
})