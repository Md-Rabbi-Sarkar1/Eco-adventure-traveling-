import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import 'animate.css';
import { AuthContext } from '../Provider/AuthProvider';


export default function Register() {
  const {signInWithGoogle,user,loading,SetLoading} = useContext(AuthContext)
  const signGoogle =()=>{
    signInWithGoogle()
    .then(result=>console.log(result))
    .catch(error=>console.log(error.massege))
  }
  return (
    <div  className="hero bg-base-200 min-h-screen">
    <div className="hero-content flex-col ">
      <div className="text-center lg:text-left">
        <h1 className="text-5xl font-bold">Login now!</h1>
        
      </div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <form className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input type="text" placeholder="Your Name" className="input input-bordered" required />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Photo Url</span>
            </label>
            <input type="text" placeholder="Your Photo Url" className="input input-bordered" required />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input type="email" placeholder="email" className="input input-bordered" required />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input type="password" placeholder="password" className="input input-bordered" required />
            <label className="label">
              <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
            </label>
          </div>
          <div className='flex'>
            <p>Already have account</p>
            <Link to= '/login'><button className='rounded bg-slate-200 p-1'>login</button></Link>
          </div>
          <div className="form-control mt-6">
            <button onClick={signGoogle} className="btn btn-primary">With Google</button>
          </div>
          <div className="form-control mt-6">
            <button className="btn btn-primary">Register</button>
          </div>
        </form>
      </div>
    </div>
  </div>
  )
}
