import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { registerUser } from '../services/authService'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../redux/authSlice'
import { useNavigate } from 'react-router-dom'


function Register() {
  const dispatch = useDispatch()
const navigate = useNavigate()

const [formData, setFormData] = useState({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const [error, setError] = useState('')


const handleChange = (e) => {
  const { name, value } = e.target

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }))
}

const registerMutation = useMutation({
  mutationFn: registerUser,

  onSuccess: (user) => {
    localStorage.setItem('user', JSON.stringify(user))
    dispatch(setCredentials(user))
    navigate('/')
  },

  onError: (error) => {
    setError(error.message)
  },
})

const handleSubmit = (e) => {
  e.preventDefault()
  setError('')

  if (
    !formData.name.trim() ||
    !formData.email.trim() ||
    !formData.password.trim() ||
    !formData.confirmPassword.trim()
  ) {
    setError('Please fill in all fields.')
    return
  }

  if (!/\S+@\S+\.\S+/.test(formData.email)) {
    setError('Please enter a valid email address.')
    return
  }

  if (formData.password.length < 6) {
    setError('Password must be at least 6 characters.')
    return
  }

  if (formData.password !== formData.confirmPassword) {
    setError('Passwords do not match.')
    return
  }

  registerMutation.mutate(formData)
}




  return (
    <main className="min-h-screen px-8 py-16 text-center">
      <h1 className="text-4xl font-semibold tracking-wide">
        Create Your Account
      </h1>

      <p className="mt-4 text-[#8A7565]">
        Join GLOWÉ and discover your skincare routine.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto mt-10 max-w-md space-y-5"
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full rounded-md border border-[#D8CFC5] bg-white px-4 py-3 outline-none focus:border-[#8A7565]"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-md border border-[#D8CFC5] bg-white px-4 py-3 outline-none focus:border-[#8A7565]"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full rounded-md border border-[#D8CFC5] bg-white px-4 py-3 outline-none focus:border-[#8A7565]"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="w-full rounded-md border border-[#D8CFC5] bg-white px-4 py-3 outline-none focus:border-[#8A7565]"
        />
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="w-full rounded-md bg-[#292725] py-3 text-white transition hover:bg-[#8A7565] disabled:opacity-50"
        >
          {registerMutation.isPending ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
    </main>
  )
}

export default Register