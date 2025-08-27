import { createContext, useState } from "react";

export const CartContext = createContext(null);

export const CartProvider = (props)=>{
    const [cartItem,setCartItem]= useState([]);
    return(
        <CartContext.Provider value={{setCartItem,cartItem}} >
            {props.children}
        </CartContext.Provider>
    )
}
