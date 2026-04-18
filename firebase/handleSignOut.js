import { signOut } from "firebase/auth";
import { auth } from "./config";

export function handleSignOut(){
    signOut(auth).then((result)=>{
        alert('Log Out SuccessFull');
    })
}