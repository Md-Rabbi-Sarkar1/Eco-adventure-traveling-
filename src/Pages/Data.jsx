import React from 'react'
import { Link, useParams } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init();
export default function Data({data}) {
    const {adventureTitle,image,id,shortDescription} = data;


  return (
<div data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000" className='text-center mt-10 space-y-5 mb-10'>
   <h1 className='text-2xl'> {adventureTitle}</h1>
    <img className='w-1/2 mx-auto' src={image} alt="" />
    <h1>{shortDescription}</h1>
    <button className='btn'><Link to={`details/${id}`}>Explor Now</Link></button>

    </div>
  )
}
