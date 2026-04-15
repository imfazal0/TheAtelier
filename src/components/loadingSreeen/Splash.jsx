import React from 'react'

const Splash = () => {
    return (
        <div className='screen bg-[#006B54] text-[#ACEAD4] font-semibold text-3xl center uppercase flex flex-col'>
            <div className='flex items-center justify-center flex-col scale-200'>
                <div className='p-5'><img src="/Stars.png" className='invert opacity-40 animate-pulse' /></div>
                <div>The Atelier</div>
                <div className='text-xs text-white capitalize'>Providing Excellance</div>
                <div className='pt-20'>
                    <div className='w-5 h-5 border-t rounded-full animate-spin '></div>
                </div>
            </div>
        </div>
    )
}

export default Splash