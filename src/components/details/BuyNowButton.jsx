import React from 'react'
import { addToCart } from '../../../firebase/updateCart'

const BuyNowButton = ({price,itemId,userId}) => {
    function handlCart(){
        addToCart(userId,itemId)
    }
  return (
    <div className='w-[95%] h-[10vh] bg-white/80 rounded-2xl shadow-2xl flex flex-col text px-5 fixed bottom-[10vh]'>
        <div>Price </div>
        <div className='flex justify-between  items-center text-2xl default-text'>
            <div> 
                ${price} 
            </div>
            <div className='flex gap-2'>
                <button onClick={handlCart} className='bg-light w-full  text-sm p-2 rounded-2xl '>
                Add To Cart
            </button>
            <button className='default w-full  text-sm p-2 rounded-2xl '>
                Buy Now
            </button>
            </div>
        </div>
    </div>
  )
}

export default BuyNowButton