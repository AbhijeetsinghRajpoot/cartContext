import { useContext, useState } from 'react'
import './App.css';
import { counterContext } from './components/context';
import Button from './components/Button';
import Item from './components/Item';
import Cart from './components/Cart';
import { CartContext } from './components/context/CartContext';

function App() {
const counter = useContext(CartContext)
console.log(counter);
  return (
    <div>
      <div>   
        <Cart/>
      </div>
    <h1>Count {counter.counter} </h1>
    <Button/>
    <div>
    <Item Name="macbook pro" INR={1000}/>
    <Item Name="Iphone" INR={800}/>
    <Item Name="Ipad"INR={600}/>
    </div>

    </div>
  )
}

export default App
