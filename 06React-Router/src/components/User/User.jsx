import React from 'react'
import { useParams } from 'react-router'

const User = () => {
    //custom Hook
    const {id} = useParams();
  return (
    <div className='text-center min-h-100 bg-gray-600 text-white text-3xl p-4'>
      User: {id}
    </div>
  )
}

export default User
