import React from 'react'
import { Link } from 'react-router-dom'

export default function ErrorElement() {
  return (
    <div className='flex flex-col items-center mt-10'>
        <div>404</div>
        
        <Link to='/'><button className='bg-orange-300 p-2 rounded-full'>Back to Home</button></Link>
    </div>
    
  )
}
