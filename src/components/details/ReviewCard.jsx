import { RiStarFill } from '@remixicon/react'
import React from 'react'

const ReviewCard = () => {
  return (
    <div className='w-full min-h-[15vh] bg-white mt-5 rounded-2xl p-2 flex flex-col'>
        <div className='h-20 flex items-center default-text gap-2 '>
            <img src="/Stars.png" className=' bg-gray-300 h-1/2  aspect-square object-cover rounded-full'  />
            <span>Rahul Kashyap khurana </span>
        </div>
        <div className='flex text-sm'><RiStarFill /><RiStarFill /><RiStarFill /><RiStarFill /></div>
        <div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Incidunt repellendus magni cum officia corporis voluptatibus fuga natus quia? Fugiat, ex possimus maiores incidunt at tenetur.</div>
    </div>
  )
}

export default ReviewCard