import axios from 'axios'

const BASE_URL='http://localhost:3000'

export const getCart =async(userId)=>{
    const response= await axios.get(`${BASE_URL}/carts`,{
        params:{userId},
    })

    if(response.data.length > 0){
        return response.data[0]
    }

    const newCart=await axios.post(`${BASE_URL}/carts`,{
        id:userId,
        userId,
        items:[]
    })

    return newCart.data

}

export const saveCart =async({userId,items})=>{
const cart =await getCart(userId)

    const response=await axios.patch(`${BASE_URL}/carts/${cart.id}`,
        {items}
    )

    return response.data
}