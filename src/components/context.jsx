import {createContext, useState} from "react"

export const counterContext = createContext(null);

export const ContextProvider = (props)=>{
    const [counter,setcount] = useState(0);
    return(
        <counterContext.Provider value={{setcount,counter,name:"abhijeet"}} >
            {props.children}
        </counterContext.Provider>
    );
};
