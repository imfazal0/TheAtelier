import { RiStarFill } from '@remixicon/react'
import React from 'react'

const ProductMainDetails = ({category,name,discription,price,review , rating}) => {
    return (
        <section className='default-text bg-white mt-5 p-2 rounded-xl'>
            <div >Category : {category}</div>
            <div className='text-black text-3xl capitalize py-2'>
                {name}
            </div>
            <div className='text-xl text-gray-700'>
                {discription}
            </div>
            <div className='w-full flex p-5 mnbold justify-between '>
                <div>
                    <span className='line-through  text-gray-500 text-xl mr-5'>${(price+(price*0.2)).toFixed(1)}</span>
                    <span className='text-4xl'>${price}</span>
                </div>
                <div className=' center text-lg px-2 rounded-2xl bg-light'>
                    <RiStarFill />
                        {rating}({review}) 
                </div>
            </div>
        </section>
    )
}

export default ProductMainDetails