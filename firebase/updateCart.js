import { doc, serverTimestamp, setDoc } from "firebase/firestore"
import { db } from "./config"
import { getUserServices } from "./getUserServices";
import { useContext } from "react";
import { CartContext } from "../src/context/CartGridUpdate";

export async function addToCart(userId, itemId ) {
    let cart = []

    await getUserServices(userId).then(res=>{
        cart = res.cart;
    })
    console.log(cart);
    
    const newCart = [];
    let elemMatch = false;
    let quantity ;

    if (!cart.length) newCart.push({itemId: itemId , quantity: 1});
    else{
        cart.forEach(elem => {
            if(elem.itemId === itemId){
                elem.quantity++
                elemMatch = true
                quantity = elem.quantity
            }
            newCart.push(elem);
        })
        if (!elemMatch) newCart.push({itemId: itemId , quantity: 1})
    } 


    
    const docRef = doc(db,'users',userId);
    await setDoc(docRef,{cart:newCart},{merge:true});

    return quantity
}

export async function removeToCart(userId, itemId ) {
    let cart = [];

    await getUserServices(userId).then((res)=>{
        cart = res.cart;
    })
    const newCart = []
    let newQuantity 

    cart.forEach(element=>{
        if (element.itemId === itemId) {
           if (element.quantity > 1 ) {
             element.quantity-- 
        }
        
        newQuantity = element.quantity
        }

        newCart.push(element);
    })
    
    console.log(cart);
    
    const docRef = doc(db,'users',userId);
    await setDoc(docRef,{cart:newCart},{merge:true});

    return  newQuantity
}

export async function removeCartItem(userId , itemId){
    let cart =[]
    const cc = useContext(CartContext)
    cc.setUpdateCart(prev => (!prev))

    await getUserServices(userId).then(res => {
        cart = res.cart;
    })

    cart = cart.filter(elem => {
        if (elem.itemId === itemId) return false;
        return true;
    })
   
    const docRef = doc(db,'users',userId);
    await setDoc(docRef,{cart:cart},{merge:true});

}
