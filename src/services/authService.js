import axios from 'axios'


const BASE_URL = 'http://localhost:3000'

export const loginUser= async ({email,password})=>{
    const response = await axios.get(`${BASE_URL}/users`,{
        params:{
            email:email,
        },
    })

    const users =response.data

    const user = users.find(
        (user)=>user.password===password
    )

    if(!user){
        throw new Error('invalid email or password')
    }

    const {password:_,...safeuser}= user
    return safeuser

}