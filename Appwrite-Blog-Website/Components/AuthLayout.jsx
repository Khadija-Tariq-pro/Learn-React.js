import React, {useState, useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


const Protected = ({children, authenticated = true}) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const authStatus = useSelector((state) => state.auth.status)

  useEffect(() => { 
    // true and ((true != true) = false) = false
    if (authenticated && authStatus !== authenticated) {
      navigate('/login')
    } // false and ((true != false) = false) = true
    else if (!authenticated && authStatus !== authenticated) {
      navigate('/')
    }
    setLoading(false)
  }, [authStatus,authenticated, navigate])

  return (
   loading ? <h1 className='text-white text-center text-2xl'>Loading...</h1> : children
  )
}

export default Protected
