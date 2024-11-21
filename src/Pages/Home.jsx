import React from 'react'
import Slider from '../Component/Slider'
import { useLoaderData } from 'react-router-dom'
import Data from './Data';
import Blogs from '../Component/Blogs';
import News from '../Component/News';



export default function Home() {
    const datas = useLoaderData();
    // console.log(datas)
  return (
    <div>
       <Slider></Slider>
       
    
       <h1 className='text-4xl text-center my-5'>See Our Adventure</h1>
       {datas.map((data,index)=><Data key={index} data={data}></Data>)}
       <Blogs></Blogs>
          <News></News>
    </div>
  )
}
