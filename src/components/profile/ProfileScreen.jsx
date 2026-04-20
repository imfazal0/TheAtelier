import React, { useEffect, useState } from 'react'
import ProfileImage from './ProfileImage';
import LocationOption from './LocationOption';
import WishList from './WishList';
import Settings from './Settings';
import { doc, onSnapshot } from "firebase/firestore";
import Splash from '../loadingSreeen/Splash';
import { db } from '../../../firebase/config';

const ProfileScreen = ({ user }) => {

    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.uid) return;

        const unsub = onSnapshot(
            doc(db, "users", user.uid),
            (docSnap) => {
                if (docSnap.exists()) {
                    setUserData(docSnap.data());
                } else {
                    setUserData(null);
                }
                setLoading(false);
            },
            () => {
                setLoading(false);
            }
        );

        return () => unsub();
    }, [user?.uid]);

    if (loading) {
        return <Splash/>;
    }

    return (
        <main className='screen bg-white px-5'>
            <ProfileImage user={user} />

            <LocationOption
                uid={user.uid}
                existingData={userData?.address}
                profileData={userData?.profile}
            />

            <WishList userId={user.uid} />

            <Settings userData={userData} />
        </main>
    )
}

export default ProfileScreen;