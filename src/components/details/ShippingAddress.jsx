import { RiMapPin2Fill } from '@remixicon/react'
import React from 'react'

const ShippingAddress = () => {
  return (
    <section className='w-full h-[15vh] bg-white mt-5 rounded-tl-2xl  rounded-br-2xl flex-col center gap-5'>
            <div className='text-xl font-semibold text-gray-600'>Shipping Address</div>
            <div className='center default-text gap-5'><RiMapPin2Fill />113 , Streen 12 , New Jursey USA </div>
    </section>
  )
}

export default ShippingAddress