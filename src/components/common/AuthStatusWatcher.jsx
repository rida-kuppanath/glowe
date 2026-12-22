import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../../redux/authSlice'
import { getUserById } from '../../services/authService'

function AuthStatusWatcher() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.auth.user)
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  )

  const { data } = useQuery({
    queryKey: ['userStatus', user?.id],
    queryFn: () => getUserById(user.id),
    enabled: isAuthenticated && !!user?.id,
    refetchInterval: 5000,
    retry: false,
  })

  useEffect(() => {
    if (data?.isBlocked) {
      dispatch(logout())
      navigate('/login', { replace: true })
    }
  }, [data, dispatch, navigate])

  return null
}

export default AuthStatusWatcher