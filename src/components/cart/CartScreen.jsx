import React from 'react'
import CartGrid from './CartGrid'
import OrderSummary from './OrderSummary'

const CartScreen = () => {
  return (
    <div className='screen bg-white px-5'>
        <CartGrid/>
        <OrderSummary/>
        <div className='py-[10vh]'>

        </div>
    </div>
  )
}

export default CartScreen