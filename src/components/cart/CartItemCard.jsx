import { RiDeleteBinFill } from '@remixicon/react'
import React from 'react'

const CartItemCard = () => {
  return (
    <div className='w-full h-[30vh] bg-gray-200 mt-2 rounded-2xl flex p-5 '>
        <div className='h-full overflow-hidden flex flex-col'>
            <div>
                <img src="/bagImd.png" className='h-full w-full object-contain' alt="" />
            </div>
            <div className='default-text font-semibold h-full flex items-center '>
                Total Amount<br/>
                $1180
            </div>    
        </div>
        <div className='h-full flex flex-col  px-5 '>
            <div>Premium Quality Bag invelop office bag</div>
            <div className='default-text text-xl'>$590</div>
            <div className='w-full bg-light h-full rounded-2xl flex justify-between text-3xl items-center  mt-5 text-gray-400'>
                <button className='w-full h-full flex items-center justify-center font-bold border-r border-gray-300'>+</button>
                <div className='w-full h-full flex items-center justify-center'>2</div>
                <button className='w-full h-full flex items-center justify-center font-bold border-l border-gray-300'>-</button>
            </div>
            <div className='w-full h-full  flex items-center '>
                <button className='text-gray-600 flex font-semibold '><RiDeleteBinFill />Remove</button>
            </div>
        </div>
    </div>
  )
}

export default CartItemCard