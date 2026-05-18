import { signInWithPopup } from "firebase/auth";
import { auth } from "./config";
import { GoogleAuthProvider } from "firebase/auth";

export function signUpWithGoogle(){
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth,provider).then((result)=>{
        
    }).catch((error)=>{
        alert("Error in Log in , Please Login Again")
    })
}