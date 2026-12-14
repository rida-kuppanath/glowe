import axios from 'axios'

const BASE_URL='http://localhost:3000'

export const adminLogin = async(email,password)=>{
    const response =await axios.get(`${BASE_URL}/admins`,{
        params:{
            email,
            password,
        },
    })
    if (response.data.length === 0){
        throw new Error('Invalid Admin Email or Password')
    }
    return response.data[0]
}