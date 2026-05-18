import { RiDeleteBinFill } from '@remixicon/react'
import React, { useEffect, useState } from 'react'
import { getDetails } from '../../../firebase/getProductDetails'
import Splash from '../loadingSreeen/Splash'
import CartSkeleton from './CartSkeleton'
import { addToCart, removeCartItem, removeToCart } from '../../../firebase/updateCart'

const CartItemCard = ({item , userId}) => {
    const [itemData,setItemData] = useState(null)
    const [loading , setLoading] = useState(true)
    const [quantity, setQuantity] = useState(item.quantity)
    
    useEffect(()=>{
        getDetails(item.itemId).then((res)=>{
            setItemData(res.data);
            setLoading(res.loading)
            
        })
    },[])
    
    


  return loading ? <CartSkeleton/> : (
    <div className='w-full h-[30vh] bg-gray-200 mt-2 rounded-2xl flex p-5 '>
        <div className='h-full overflow-hidden flex flex-col'>
            <div className='h-4/5'>
                <img src={itemData.images[0]} className='h-full rounded-2xl w-full  object-contain' alt="" />
            </div>
            <div className='default-text text-2xl font-semibold h-1/5  flex items-center '>
                Total Amount<br/>
                $ {itemData.price*item.quantity}
            </div>    
        </div>
        <div className='h-full flex flex-col  px-5 '>
            <div>{itemData.name}</div>
            <div>{itemData.description}</div>
            <div className='default-text text-xl'>${itemData.price}</div>
            <div className='w-full bg-light h-full rounded-2xl flex justify-between text-3xl items-center  mt-5 text-gray-400'>
                <button className='w-full h-full flex items-center justify-center font-bold border-r border-gray-300' onClick={()=>{addToCart(userId , item.itemId).then(res=>(setQuantity(res)))}} >+</button>
                <div className='w-full h-full flex items-center justify-center'>{quantity}</div>
                <button className='w-full h-full flex items-center justify-center font-bold border-l border-gray-300' onClick={()=>{removeToCart(userId , item.itemId).then(res=>(setQuantity(res)))}}>-</button>
            </div>
            <div className='w-full h-full  flex items-center '>
                <button className='text-gray-600 flex font-semibold ' onClick={()=>{removeCartItem(userId , item.itemId)}}><RiDeleteBinFill />Remove</button>
            </div>
        </div>
    </div>
  )
}

export default CartItemCard