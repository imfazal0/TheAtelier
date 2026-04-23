import React, { useEffect } from 'react'
import ProductCard from './ProductCard'
import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { db } from '../../../firebase/config'
import { useState } from 'react'
const ProductGrid = () => {
  const [data , setData] = useState([]);
  
  useEffect(() => {
    
    const getData = async () => {
      const docRef = collection(db, 'products')
      await getDocs(docRef).then((result)=>{
        setData(result.docs)
      })
    }
    return () => getData()
  }, [])

  return (
    <div className='screen'>
      {
      data?.map((item)=>(<ProductCard item={item.data()} key={item.data().id}/>))

      }
       <footer className=' bg-yellow-400 w-full h-[10vh] pb-[10vh]' >

            </footer>
    </div>
  )
}

export default ProductGrid