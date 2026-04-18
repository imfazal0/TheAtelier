import React, { useContext } from 'react'
import { UserInfo } from '../../context/userContext'

const ProfileImage = () => {
    const uc = useContext(UserInfo);
  return (
    <section className='w-full max-h-1/3'>
            <img src="" alt="" />
    </section>
  )
}

export default ProfileImage