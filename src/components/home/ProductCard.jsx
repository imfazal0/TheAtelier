import React from 'react'

const ProductCard = () => {
  return (
    <div className='w-full h-[50vh] mt-5 bg-white rounded-2xl overflow-hidden'>
      <div className='w-full h-2/3 overflow-hidden'><img src="public/bagimd.png" alt="" className='object-contain h-full '  /></div>
      <div className='w-full h-1/3 flex flex-row items-center gap-5 px-5 font-semibold'>
        <div className='screen flex justify-center  flex-col'>
          Mini Envelope Note
          <span className='text-2xl default-text mdBold'>$590</span>
        </div>
        <div className='screen center'>
          <button className='default p-2 rounded-xl'>Chekout</button>
        </div>
      </div>


    </div>
  )
}

export default ProductCard