import React, { useEffect, useState } from 'react'
import ProductImge from './ProductImge'
import ProductMoreImage from './ProductMoreImage'
import ProductMainDetails from './ProductMainDetails'
import ShippingAddress from './ShippingAddress'
import BuyNowButton from './BuyNowButton'
import Details from './Details'
import ReviewsGrid from './ReviewsGrid'
import { useLocation, useParams } from 'react-router'
import { getDetails } from '../../../firebase/getProductDetails'
import Splash from '../loadingSreeen/Splash'

const ProductDetailsScreen = ({user}) => {
  const state = useLocation();
  const {id} = useParams();
  const [data , setData ] = useState({});
  const [loading , setLoading] = useState(true);
  useEffect(()=>{    
      if(!state.state){
       getDetails(id).then((result)=>{
            setData(result.data);
            setLoading(result.loading)
       })
      }else{
        setData(state.state);
        setLoading(false)
      }
  },[])

  useEffect(()=>{
     console.log("data",data);
    console.log(loading);
    
  },[data])

  return loading ? <Splash/> : (
    <main className='relative screen px-5 '>
        <ProductImge img={data?.images[0]} />
        <ProductMoreImage img={data?.images}/>
        <ProductMainDetails category={data?.category} name={data?.id} discription={data?.description} price={data?.price} review={data?.reviewsCount} rating={data?.rating}/>
        {/* <ShippingAddress address={} />         */}
        <Details specifications={data?.specifications} />
        <ReviewsGrid/>
        <BuyNowButton price={data?.price} userId={user.uid} itemId={data?.id}/>

        <div className=' pb-[20vh]'>

        </div>
    </main>
  )
}

export default ProductDetailsScreen