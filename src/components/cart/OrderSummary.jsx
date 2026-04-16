import React from 'react'

const OrderSummary = () => {
    return (
        <div className='w-full min-h-[30vh] bg-white shadow-lg mt-5  rounded-2xl text-xl p-3 font-semibold'>
            <div className='text-3xl default-text '>Order Summary</div>
            <div className='w-full h-[20vh] flex flex-col mt-2'>
                <div className='flex justify-between h-full'><span>SubTotal :</span><span>$1180</span> </div>
                <div className='flex justify-between h-full'><span>Shipping:</span> <span>Free</span></div>
                <div className='flex justify-between h-full'><span>Extimated Tax : </span><span>$20</span></div>
                <div className='flex justify-between h-full border-t border-gray-300 default-text'><span>Total : </span><span>$1200</span></div>
            </div>
                <div className='w-full h-full flex items-center justify-center'>
                    <button className='w-full h-full default rounded-xl p-2'>Place Order</button>
                </div>
            
        </div>
    )
}

export default OrderSummary