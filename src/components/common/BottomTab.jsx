import { RiHome5Line, RiSearchLine, RiShoppingCart2Fill, RiUserFill } from '@remixicon/react'
import React from 'react'
import { Link, useLocation } from 'react-router'

const BottomTab = () => {
  const location = useLocation()

  const tabArr = [
    { name: "Home", path: "/", icon: <RiHome5Line size={23} /> },
    { name: "Search", path: "/search", icon: <RiSearchLine size={23} /> },
    { name: "Cart", path: "/cart", icon: <RiShoppingCart2Fill size={23} /> },
    { name: "Profile", path: "/profile", icon: <RiUserFill size={23} /> },
  ]

  return (
    <div className='w-full h-[8vh] bg-white p-1 rounded-t-2xl shadow-2xl shadow-black fixed bottom-0 grid grid-cols-4 gap-2'>
      {tabArr.map((item) => {
        const isActive =
          item.path === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(item.path)

        return (
          <Link
            key={item.name}
            to={item.path}
            className={`screen center flex-col text-sm rounded-lg select-none ${
              isActive ? 'bg-[#E2F8EC]' : ''
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        )
      })}
    </div>
  )
}

export default BottomTab