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
    

    if (user.isBlocked) {
      throw new Error('Your account has been blocked. Please contact support.')
    }

 
    const {password:_,...safeuser}= user
    return safeuser

}

export const registerUser = async (userData) => {
  const response = await axios.get(`${BASE_URL}/users`, {
    params: { email: userData.email },
  })

  if (response.data.length > 0) {
    throw new Error('An account with this email already exists.')
  }

  const { confirmPassword, ...newUser } = userData

  const createResponse = await axios.post(
    `${BASE_URL}/users`,
    newUser
  )

  const { password: _, ...safeUser } = createResponse.data

  return safeUser
}
export const getUserById = async (id) => {
  const response = await axios.get(`${BASE_URL}/users/${id}`)
  return response.data
}
export const updateProfile = async (id, updatedData)=>{
  const response = await axios.patch(`${BASE_URL}/users/${id}`,updatedData)

  return response.data
} 