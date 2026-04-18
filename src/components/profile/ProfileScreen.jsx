import React from 'react'
import UserContext from '../../context/userContext'
import ProfileImage from './ProfileImage';

const ProfileScreen = ({user}) => {
    console.log(user);
    
    return (
       
            <main className='screen bg-white'>
                <ProfileImage/>
            </main>
        
    )
}

export default ProfileScreen