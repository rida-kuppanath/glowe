import axios from "axios";

const BASE_URL='http://localhost:3000'

export const getWishlist =async(userId)=>{
    const response =await axios.get(`${BASE_URL}/wishlists`,{
        params:{userId},
    })

    if(response.data.length > 0){
        return response.data[0]
    }

    const newWhishlist =await axios.post(`${BASE_URL}/wishlists`,{
        id:userId,
        userId,
        items:[]
    })

    return newWhishlist.data

}

export const saveWishlist = async({userId,items})=>{
    const wishlist = await getWishlist(userId)

    const response = await axios.patch(`${BASE_URL}/wishlists/${wishlist.id}`,
        {items}
    )

        return response.data
}
