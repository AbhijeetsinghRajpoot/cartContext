import { useContext } from "react";
import { CartContext } from "./context/CartContext";

const Cart = ()=>{
    const {cartItem} = useContext(CartContext)
    console.log(cartItem.map((i)=>i.INR));
    const Value = cartItem.reduce((a,b)=>a + b.INR,0)
    return (
        <div style={{width:"500px",display:"flex"}}>
           <div>
           <ol>
            {cartItem.map((i)=><li>
                {i.Name}
            </li>)}
            </ol>
           </div>
            <span><p>Total Price: $ {Value} /-</p></span>
        </div>
    )
}

export default Cart;