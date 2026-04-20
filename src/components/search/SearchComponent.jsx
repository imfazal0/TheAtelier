import { RiCloseLine, RiHistoryFill, RiSearchLine } from '@remixicon/react'
import React from 'react'

const SearchComponent = () => {
    const searchHistory = ['Long Hair perfume' , 'large t shirt' , 'motorola 10 pro']
    return (
        <section className='max-h-[30vh] w-full '>
            <div className='w-full h-[8vh] relative flex items-center'>
                <input type="text" className='screen bg-gray-400/50 rounded-2xl default-text text-xl px-5' placeholder='Search For Amezing Items' />
                <RiSearchLine className='absolute  right-5 default-text' size={30}/>
            </div>
            {/* Search History from localStorage */}
            <div className='screen flex flex-col gap-1 mt-5'>   
                <p className='text-xl flex items-end text-gray-700 gap-2'>Search History <RiHistoryFill size={20}/></p>
                {
                    searchHistory.map((item)=>{
                        return(
                            <div className='screen bg-gray-400/50 p-2 rounded-xl flex items-center justify-between px-5 text-gray-600'>
                                   <p>{item}</p> 
                                   <p><RiCloseLine size={20} /></p>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    )
}

export default SearchComponent