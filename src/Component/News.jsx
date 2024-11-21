import React from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init();

export default function News() {

  return (
    <div data-aos="fade-down">
        <h1 className='text-5xl my-5 text-center border p-16 mx-10'>Latest News</h1>
    </div>
  )
}
