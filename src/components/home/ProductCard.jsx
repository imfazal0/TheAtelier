import React from 'react'
import { Link } from 'react-router'

const ProductCard = ({item}) => {
  
  return (
    <div className='w-full h-[50vh] mt-5 bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col'>
      <div className='w-full h-2/3 overflow-hidden'><img src={item.images[0]} alt="" className='object-cover w-full '  /></div>
      <div className='w-full h-1/3 py-5  items-center gap-5 px-5 font-semibold'>
        <div className=' flex justify-center   flex-col capitalize font-semibold text-3xl'>
         {item.id}
          <span className='text-2xl default-text mdBold'>${item.price}</span>
        </div>
        <div className='p-2'>
          <Link to={`/product/${item.id}`} state={item} className='default p-2 rounded-xl w-full'>Chekout</Link>
        </div>
      </div>


    </div>
  )
}

export default ProductCard