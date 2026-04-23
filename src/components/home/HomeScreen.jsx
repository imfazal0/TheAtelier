import React from 'react'
import Categories from './Categories'
import Featured from './Featured'
import ProductGrid from './ProductGrid'

const HomeScreen = () => {
  return (
    <div className='screen pt-[2vh] px-5  gap-5'>
            <Categories/>
            <Featured/>
            <ProductGrid/>
           
    </div>
  )
}

export default HomeScreen