import React from 'react'
import ReviewCard from './ReviewCard' 

const ReviewsGrid = () => {
  return (
    <div className='w-full p-5'>
        <div className='w-full h-[5vh] default-text text-2xl flex justify-between'>
            <div>FeedBack</div>
            <div className=' default px-2 center text-sm rounded-xl'>Write A Review</div>
        </div>

        <ReviewCard/>
        

    </div>
  )
}

export default ReviewsGrid