import { use, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { loginUser } from '../services/authService'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../redux/authSlice'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email,setEmail]=useState("")
  const [password, setPassword] = useState('')
  const [error ,seterror]=useState('')

  const navigate =useNavigate()

const loginMutation = useMutation({
    mutationFn:loginUser,

    onSuccess: (user) => {
      localStorage.setItem('user', JSON.stringify(user))
      dispatch(setCredentials(user))
      navigate('/')
    },
})


const dispatch=useDispatch()

  const handleSubmit = async (e) => {
    e.preventDefault()

    seterror("")

    if(!email.trim()|| !password.trim()){
        seterror("Please enter both email and password")
        return 
    }

    if(!/\S+@\S+\.\S+/.test(email)){
        seterror('Please enter a valid email address')
        return 
    }
    try{
        const user=await loginMutation.mutateAsync({
            email,
            password,
        })

        localStorage.setItem('user',JSON.stringify(user))

        dispatch(setCredentials(user))

        console.log('login successful:',user);
        
    }catch(error){
        seterror(error.message)
    }
    
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F5F0] px-4 py-10">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-[0_10px_50px_rgba(41,39,37,0.07)] sm:p-10">


        <div className="mb-8 text-center">
          <h1 className="font-serif text-4xl tracking-[0.18em] text-[#292725]">
            GLOWÉ
          </h1>

          <p className="mt-2 text-xs tracking-[0.2em] text-[#8A7565]">
            SKINCARE, SIMPLIFIED.
          </p>
        </div>

        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl text-[#292725]">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-[#8A7565]">
            Sign in to continue your skincare journey.
          </p>
        </div>

   
        <form onSubmit={handleSubmit} 
        noValidate
        className="space-y-5">

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#292725]"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-[#E5DED5] px-4 py-3 text-sm outline-none transition focus:border-[#8A7565] focus:ring-1 focus:ring-[#8A7565]"
            />
          </div>


          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#292725]"
            >
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#E5DED5] px-4 py-3 pr-16 text-sm outline-none transition focus:border-[#8A7565] focus:ring-1 focus:ring-[#8A7565]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-[#8A7565] hover:text-[#292725]"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>


          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-[#6F665F]">
              <input
                type="checkbox"
                className="accent-[#8A7565]"
              />
              Remember me
            </label>

            <a
              href="#"
              className="text-[#8A7565] transition hover:text-[#292725]"
            >
              Forgot password?
            </a>
          </div>

            {error && (
                <p className="text-sm text-red-600">
                    {error}
                </p>
            )}
          
          <button
            type="submit"
            disabled={loginMutation.ispending}
            className="w-full rounded-lg bg-[#292725] py-3.5 text-sm font-medium tracking-wide text-white transition hover:bg-[#55483F]"
          >
            {loginMutation.isPending ?"Signing in....": "Sign In"}
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-[#8A7565]">
          Don't have an account?{' '}
         <Link
            to="/register"
            className="font-semibold text-[#292725] hover:underline"
          >
            Create Account
          </Link>
        </p>

        <p className="mt-8 text-center text-xs tracking-wide text-[#A69A8F]">
          YOUR SKIN. YOUR GLOW. YOUR JOURNEY.
        </p>

      </div>
    </div>
  )
}

export default Login
