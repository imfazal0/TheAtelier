import React from 'react'
import handleSignOut from '../../../firebase/handleSignOut'

const LogOutModal = ({setShowLogOutModal }) => {
  return (
    <section className='w-screen h-screen fixed top-0 left-0 bg-white/90 flex flex-col items-center justify-center px-5 font-bold'>
            <button onClick={handleSignOut} className='w-full h-[10vh] bg-red-600/80 text-white text-3xl rounded-2xl'>Log Out</button>
            <button className='w-full h-[10vh]' onClick={()=>{setShowLogOutModal(false)}}>Cancle</button>
    </section>
  )
}

export default LogOutModal