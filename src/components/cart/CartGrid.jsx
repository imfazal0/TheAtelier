import { RiShoppingBagFill } from '@remixicon/react'
import React from 'react'
import CartItemCard from './CartItemCard'

const CartGrid = () => {
  return (
    <div className='screen '>
        <div className='text-2xl default-text'>
            <span className='flex items-center gap-2'>Shopping Bag <span><RiShoppingBagFill /></span></span>
            <span className='text-sm text-gray-600'>#3 items are there in your bag</span>
        </div>
            <CartItemCard/>
    </div>
  )
}

export default CartGrid