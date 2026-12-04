import { createSlice } from "@reduxjs/toolkit";

const storedUser =localStorage.getItem('user')

const initialState={
    user: storedUser ? JSON.parse(storedUser):null,
    isAuthenticated: Boolean(storedUser),
}


const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        setCredentials:(state,action)=>{
            state.user=action.payload
            state.isAuthenticated=true
        },
        logout:(state)=>{
            state.user=null
            state.isAuthenticated=false
        },
    },
})

export const{setCredentials,logout}=authSlice.actions
export default authSlice.reducer