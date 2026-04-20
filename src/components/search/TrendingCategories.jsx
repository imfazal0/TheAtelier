import React from 'react'

const TrendingCategories = () => {
    return (
        <section className='h-1/3 mt-5 text-gray-600 uppercase'>
            <div className='py-2'>Trending Categories</div>
            <div className='h-1/2 flex gap-2 '>
                <div className=' rounded-xl overflow-hidden screen  relative'>
                    <p className='w-full absolute  text-white bottom-2 left-2 font-extrabold text-2xl leading-5 '><span className='text-xs font-thin'>Best Rated</span><br/>Couch</p>
                    <img src={'/prstack.png '} className='w-full ' alt="Category 01" />
                </div>
              <div className=' rounded-xl overflow-hidden screen  relative'>
                    <p className='w-full absolute  text-white bottom-2 left-2 font-extrabold text-2xl leading-5 '><span className='text-xs font-thin'>Best Rated</span><br/>Couch</p>
                    <img src={'/prstack.png '} className='w-full ' alt="Category 01" />
                </div>
            </div>
            <div className='w-full h-1/2 mt-2 rounded-xl bg-yellow-700'>
             <div className=' rounded-xl overflow-hidden screen  relative'>
                    <p className='w-full absolute  text-white bottom-2 left-2 font-extrabold text-2xl leading-5 '><span className='text-xs font-thin'>Best Rated</span><br/>Couch</p>
                    <img src={'/prstack.png '} className='w-full ' alt="Category 01" />
                </div>
            </div>
        </section>
    )
}

export default TrendingCategories