import React from 'react'
import ProductImge from './ProductImge'
import ProductMoreImage from './ProductMoreImage'
import ProductMainDetails from './ProductMainDetails'
import ShippingAddress from './ShippingAddress'
import BuyNowButton from './BuyNowButton'
import Details from './Details'
import ReviewsGrid from './ReviewsGrid'

const ProductDetailsScreen = () => {
  return (
    <main className='relative screen px-5 '>
        <ProductImge/>
        <ProductMoreImage/>
        <ProductMainDetails/>
        <ShippingAddress/>        
        <Details/>
        <ReviewsGrid/>
        <BuyNowButton/>

        <div className=' pb-[20vh]'>

        </div>
    </main>
  )
}

export default ProductDetailsScreen