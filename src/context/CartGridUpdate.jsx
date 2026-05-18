import { createContext, useState } from "react";

export const CartContext = createContext(null);


const CartGridUpdate = ({children}) => {
  const [updateCart , setUpdateCart] = useState(true);
  return (
    <CartContext.Provider value={{updateCart , setUpdateCart}} >
      {children}
    </CartContext.Provider>
  )
}

export default CartGridUpdate