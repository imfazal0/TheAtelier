import { RiArrowRightSLine, RiSettings4Line } from '@remixicon/react'
import React from 'react'

const Settings = () => {
  return (
     <section className='w-full min-h-[10vh] bg-gray-600/10 p-5  rounded-xl mt-5'>
        <div className='default-text text-2xl  flex items-center justify-between  gap-3 '><div className='flex items-center gap-3'><RiSettings4Line  className='bg-gray-600/20 w-15 h-15 p-2 rounded-2xl ' stroke=''/> Settings </div><RiArrowRightSLine /> </div>
        <div>Privacy , Notfication , and Security Options</div>
    </section>
  )
}

export default Settings