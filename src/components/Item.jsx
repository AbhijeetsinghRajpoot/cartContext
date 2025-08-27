import { useContext } from "react";
import { CartContext } from "./context/CartContext";

 const Item = ({Name,INR})=>{
    const {setCartItem,cartItem} = useContext(CartContext);
    return(
        <div>
            <h1>{Name}</h1>
            <p>Price : ${INR}</p>
            <button onClick={()=>setCartItem([...cartItem,{Name,INR}])} >Add to Cart</button>
        </div>
    )
}

export default Item;