import { RiHome5Line, RiSearchLine, RiShoppingCart2Fill, RiUserFill } from '@remixicon/react'
import React, { useState } from 'react'
import { Link } from 'react-router'


const BottomTab = () => {
  const tabArr = [
    {
        name:"Home",
        icon:<RiHome5Line size={23} />
    },
    {
        name:"Search",
        icon:<RiSearchLine size={23} />
    },
    {
        name:"Cart",
        icon:<RiShoppingCart2Fill size={23} />
    },
    {
        name:"Profile",
        icon:<RiUserFill size={23} />
    },
    
  ]
  const [thisTab , setThisTab] = useState('Home')
  
  return (
    <div className='w-full h-[8vh] bg-white p-1 rounded-t-2xl shadow-2xl  shadow-black  fixed bottom-0 grid grid-cols-4  gap-2'>
            {tabArr.map((item)=>(
                <div key={item.name} className={` relative screen center flex-col text-sm  rounded-lg select-none ${thisTab===item.name && 'bg-[#E2F8EC]'}  `}  >
                    <Link to={`/${item.name.toLowerCase()}`} className='z-10 screen absolute top-0 left-0 ' onClick={()=>(setThisTab(item.name))}/>
                    {item.icon}
                    {item.name}
                </div>
            ))}
    </div>
  )
}

export default BottomTab