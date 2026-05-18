import React, { useEffect, useState } from 'react'
import CartGrid from './CartGrid'
import OrderSummary from './OrderSummary'
import { getUserServices } from '../../../firebase/getUserServices';

const CartScreen = ({user}) => {
  const [cartItem , setCartItem] = useState(null);
  useEffect(()=>{
    
    getUserServices(user?.uid).then((res)=>{
      setCartItem(res.cart)
      console.log(res.cart);
      
    })
    

  },[user?.uid])
  
  return (
    <div className='screen bg-white px-5'>
        <CartGrid cartItem={cartItem} userId={user.uid} />
        <OrderSummary/>
        <div className='py-[12vh]'>

        </div>
    </div>
  )
}

export default CartScreen