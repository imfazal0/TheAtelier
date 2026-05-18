import { doc, getDoc } from "firebase/firestore";
import { db } from "./config";

export async function  getUserServices(userId){
    const userRef = doc(db,"users",userId);
    const userSnap = await getDoc(userRef);
    return userSnap.data();
}