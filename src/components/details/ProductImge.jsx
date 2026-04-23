import React from 'react'

const ProductImge = ({img}) => {
  return (
    <section className='w-full h-[50vh]  center overflow-hidden '>
        <img src={img} alt="ProductmainScreenImage" className='h-full object-contain rounded-3xl' />
    </section>
  )
}

export default ProductImge