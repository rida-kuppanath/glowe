import axios from 'axios'

const BASE_URL='http://localhost:3000'

export const adminLogin = async(email,password)=>{
    const response =await axios.get(`${BASE_URL}/admins`,{
        params:{
            email,
            password,
        },
    })
    const admin = response.data[0]

    if (!admin){
        throw new Error('Invalid Admin Email or Password')
    }

const {password:_, ...safeAdmin}= admin

    return safeAdmin
}
export const getAdminById = async (id) => {
  const response = await axios.get(`${BASE_URL}/admins/${id}`)
  return response.data
}

export const updateAdminProfile = async (id, updatedData) => {
  const response = await axios.patch(
    `${BASE_URL}/admins/${id}`,
    updatedData
  )

  return response.data
}
export const changeAdminPassword =async({
    id,
    currentPassword,
    newPassword,
})=>{
    const admin=await getAdminById(id)

    if (admin.password !== currentPassword){
        throw new Error('current password is incorrect')
    }

    const response = await axios.patch(`${BASE_URL}/admins/${id}`,
        {password:newPassword}
    )
    return response.data
}