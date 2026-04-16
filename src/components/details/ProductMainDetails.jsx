import { RiStarFill } from '@remixicon/react'
import React from 'react'

const ProductMainDetails = () => {
    return (
        <section className='default-text bg-white mt-5 p-2 rounded-xl'>
            <div >Category : Furniture</div>
            <div className='text-2xl text-gray-700'>
                Premium Green Couch Made of origional Sheep wool came from valley of indus
                river pure handmade
            </div>
            <div className='w-full flex p-5 mnbold justify-between '>
                <div>
                    <span className='line-through  text-gray-500'>$600</span>
                    <span className='text-4xl'>$590</span>
                </div>
                <div className=' center text-lg px-2 rounded-2xl bg-light'>
                    <RiStarFill />
                        4.9(124) 
                </div>
            </div>
        </section>
    )
}

export default ProductMainDetails