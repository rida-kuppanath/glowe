import { createSlice } from "@reduxjs/toolkit";

const savedAdmin= JSON.parse(localStorage.getItem('admin'))

const adminAuthSlice= createSlice({
    name:'adminAuth',
    initialState:{
        admin:savedAdmin || null,
        isAdminAuthenticated: !!savedAdmin,
    },
    reducers:{
        setAdminCredentials:(state,action)=>{
            state.admin = action.payload
            state.isAdminAuthenticated=true
            localStorage.setItem('admin',JSON.stringify(action.payload))
        },

        adminLogout:(state)=>{
            state.admin=null
            state.isAdminAuthenticated=false
            localStorage.removeItem('admin')
        },
    },
})

export const {setAdminCredentials,adminLogout}=adminAuthSlice.actions

export default adminAuthSlice.reducer