import React, { useContext } from 'react'
import { AuthContext } from '../Provider/AuthProvider';
import { Result } from 'postcss';

export default function Update() {
  const {updateprofile} = useContext(AuthContext);
  const handlesubmit = () =>{
    e.preventDefault(e);
  const name = e.target.name.value
  const photourl = e.target.photourl.value
   updateprofile({displayName: {name}, photoURL:{photourl}})
   .then(result =>{
    console.log(result)
   })
   .catch(error =>{
    console.log(error.massege)
   })
  }
  return (
    <div  className="hero bg-base-200 min-h-screen">
    <div className="hero-content flex-col ">
      <div className="text-center lg:text-left">
        <h1 className="text-5xl font-bold">Update now!</h1>
        
      </div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <form onSubmit={handlesubmit} className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input name='name' type="text" placeholder="Your Name" className="input input-bordered" required />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Photo Url</span>
            </label>
            <input name='photourl' type="text" placeholder="Your Photo Url" className="input input-bordered" required />
          </div>
         
         
         

          <div className="form-control mt-6">
            <button className="btn btn-primary">Update</button>
          </div>
        </form>
      </div>
    </div>
  </div>
  )
}
