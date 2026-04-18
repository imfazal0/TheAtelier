import React from 'react'
import ProfileImage from './ProfileImage';

const ProfileScreen = ({user}) => {
    console.log(user);
    
    return (
       
            <main className='screen bg-white'>
                <ProfileImage user={user}/>
            </main>
        
    )
}

export default ProfileScreen