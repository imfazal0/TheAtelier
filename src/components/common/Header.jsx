import { RiBox3Fill, RiMenuLine } from '@remixicon/react'
import React from 'react'

const Header = () => {
  return (
    <section className='fixed z-96 top-0 left-0 w-full h-[8vh] bg-white flex items-center justify-between px-3 text-[#006B54] font-[mnBold] text-xl '>
        <div><RiMenuLine /></div>
        <div> The Atelier </div>
        <div><RiBox3Fill /></div>
    </section>
  )
}

export default Header