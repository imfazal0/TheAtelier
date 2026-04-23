import { RiArrowRightSLine, RiHeartFill, RiRoadMapLine } from '@remixicon/react'
import React from 'react'
import { uploadProducts } from '../../../seedProducts'

const WishList = () => {
  return (
     <section className='w-full min-h-[10vh] bg-gray-600/10 p-5  rounded-xl uppercase mt-5' onClick={()=>{uploadProducts()}}>
        <div className='default-text text-2xl  flex items-center jstify-between  gap-3 '><RiHeartFill  className='bg-gray-600/20 w-15 h-15 p-2 rounded-2xl ' stroke=''/>WishList <RiArrowRightSLine /> </div>
        <div>Look at the best collection of best humanbeing</div>
    </section>
  )
}

export default WishList