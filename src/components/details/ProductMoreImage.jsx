import React from 'react'

const ProductMoreImage = ({img}) => {
  return (
    <section className='w-full h-[15vh] grid grid-cols-3 gap-2 mt-5 overflow-x-scroll'>
      {
         img?.map((pic,idx)=>(
          <div key={idx} className='screen rounded-tr-3xl rounded-bl-3xl default overflow-hidden  border-default'>
            <img src={pic} alt="" />
          </div>
         ))
      }
    </section>
  )
}

export default ProductMoreImage