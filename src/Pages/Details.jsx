import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'

export default function Details() {
    const datas = useLoaderData();
    const {ids} = useParams();
    const data = datas.find(data=>data.id==ids);
    const {id,adventureTitle,image,categoryName,shortDescription,adventureCost,bookingAvailability,location,duration,adventureLevel,includedItems,ecoFriendlyFeatures,maxGroupSize,specialInstructions}= data;
    
    
  return (
    <div className='mx-28'>
        
        <img className='mx-auto' src={image} alt="" />
        <h1>adventureTitle:{adventureTitle}</h1>
        <h1>categoryName:{categoryName}</h1>
        <h1>shortDescription:{shortDescription}</h1>
        <h1>adventureCost:{adventureCost}</h1>
        <h1>bookingAvailability:{bookingAvailability}</h1>
        <h1>location:{location}</h1>
        <h1>duration:{duration}</h1>
        <h1>adventureLevel:{adventureLevel}</h1>
        <h1>includedItems:{includedItems.map(i=><button className=' mx-2'>{i}</button>)}</h1>
        <h1>ecoFriendlyFeatures:{ecoFriendlyFeatures.map(i=><button className=' mx-2'>{i}</button>)}</h1>
        <h1>maxGroupSize:{maxGroupSize}</h1>
        <h1>specialInstructions:{specialInstructions.map(i=><button className=' mx-2'>{i}</button>)}</h1>
        <button className='btn'>Talk with Expart</button>

    </div>
  )
}
