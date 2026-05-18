import { RiGoogleFill } from '@remixicon/react'
import React from 'react'
import { signUpWithGoogle } from '../../../firebase/handleSignIn'
import { Navigate } from 'react-router'

const LoginScreen = ({user}) => {
  

  return  !user ? (
   <div className='screen px-5 flex items-center'>
     <section className='  bg-white shadow-2xl p-5 rounded-2xl '>
            <div className='text-3xl font-[mnbold] default-text  '>
                <span>Welcome Back</span><br/>
                <span className='font-medium font-sans text-lg text-gray-500 '>Login to Access Your Premium Collection and Member Benifits</span><br/>
                <span className='text-xs '>by Clicking on  Login you are agree to our Terms And condition</span>
            </div>
            <div className='screen mt-4 '>
                <button onClick={signUpWithGoogle} className='w-full h-[8vh]  bg-gray-200 rounded-2xl center text-2xl font-semibold gap-2 default-text' >
                    <RiGoogleFill />
                    Login With Google 
                </button>
                  <div>
                *Terms And Condition
            </div>
            </div>
          
    </section>
   </div>
  ): <Navigate to='/home'/>
}

export default LoginScreen