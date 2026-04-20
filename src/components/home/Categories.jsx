import { RiDiamondFill, RiGamepadFill, RiSofaFill, RiTShirtFill } from '@remixicon/react'
import React from 'react'

const categories = [{
  icon: <RiDiamondFill />,
  name: 'Jwellery'
}, {
  icon: <RiTShirtFill />,
  name: 'Clothes'
}, {
  icon: <RiSofaFill />,
  name: 'Living'
}, {
  icon: <RiGamepadFill />,
  name: 'Kids'
}]

const Categories = () => {
  return (
    <div className='w-full  grid grid-cols-4 text-[#006B54] '>
      {
        categories.map((item) => {
          return (
            <div key={item.name} className='screen  center flex-col '>
                {item.icon}
                {item.name}
            </div>
          )
        })
      }
    </div>
  )
}

export default Categories