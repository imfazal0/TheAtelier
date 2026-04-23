import { doc, getDoc } from "firebase/firestore";
import { db } from "./config";

export async function getDetails(id){
    const docRef = doc(db,'products',id);
    const docSnap = await getDoc(docRef);
    
    
    return {
        data : docSnap.data(),
        loading : false,
    };
}