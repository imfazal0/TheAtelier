import { doc, serverTimestamp, setDoc } from "firebase/firestore"
import { db } from "./config"

export async function addToCart(userId,itemId , quantity = 1) {
    const cart = [
        {
            itemId: itemId,
            quantity : quantity,
            updatedAt: serverTimestamp(),
        }
    ]

    const docRef = doc(db,'users',userId);
    await setDoc(docRef,cart,{merge:true});
    
}