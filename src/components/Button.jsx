import { useContext } from "react";
import {counterContext} from "./context"

 const Button = ()=>{
    const count = useContext(counterContext)
    return(
            <button onClick={()=>count.setcount((prev)=>prev + 1)} >
                InCrement
            </button>
    )
}

export default Button;