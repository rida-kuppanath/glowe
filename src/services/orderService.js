import axios from 'axios'

const BASE_URL = 'http://localhost:3000'

export const createOrder= async (orderData)=>{
    const response =await axios.post(
        `${BASE_URL}/orders`,
        orderData 
    )
    return response.data
}