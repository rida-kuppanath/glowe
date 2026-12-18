import axios from 'axios'

const BASE_URL = 'http://localhost:3000'

export const getUsers =async()=>{
    const response = await axios.get(`${BASE_URL}/users`)
    return response.data
}
export const updateUserStatus = async (id, isBlocked) => {
  const response = await axios.patch(`${BASE_URL}/users/${id}`, {
    isBlocked,
  })

  return response.data
}