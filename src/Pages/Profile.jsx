import React, { useContext } from 'react'
import { AuthContext } from '../Provider/AuthProvider'
import { NavLink } from 'react-router-dom'

export default function Profile() {
    const {user} =useContext(AuthContext)
  return (
    <div>
        <h1>Welcome {user?.displayName}</h1>
        <img src={user?.photoURL} alt="" />
        <p>Name: {user?.displayName}</p>
        
        <p>Email: {user?.email}</p>
        <button className='btn'><NavLink to='/update'>Update</NavLink></button>
    </div>
  )
}
