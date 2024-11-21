import React from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init();
export default function Blogs() {
  return (
    <div data-aos="fade-up">
        <h1 className='text-5xl my-5 text-center border p-16 mx-10'>Our Blogs</h1>
    </div>
  )
}
