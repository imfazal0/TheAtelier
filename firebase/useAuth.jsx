import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc} from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { auth, db } from './config'
const useAuth = () => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)   
            setLoading(false)
            if (user) {
                CreateUserService(currentUser);
            }



        })

        return () => unsubscribe()
    }, [])

    return { user, loading }
}

const CreateUserService = async (user) =>{
    const userRef = doc(db,"users", user.uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
       await setDoc(userRef,{
        name : user.displayName || '',
        email : user.email,
        photoURL : user.photoURL || '',
        lastLogin : serverTimestamp(),
        role : 'user',
        cart : []
       })   
    }else{
        await setDoc(userRef,{
            lastLogin : serverTimestamp()
        },{merge:true})
    }

}


export default useAuth