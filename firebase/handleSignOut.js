import { signOut } from "firebase/auth";
import { auth } from "./config";

export default function handleSignOut(){
    signOut(auth).then((result)=>{
        alert('Log Out SuccessFull');
    })
}