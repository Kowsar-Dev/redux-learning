import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import CardSlider from './components/CardSlider'

function App() {
 
const [isCardOpen, setIsCardOpen] = useState(false)

const toggleCart = () =>{
  setIsCardOpen (!isCardOpen)
}
  return (
    <>
     <Header onToggleCart = {toggleCart} />
     <ProductGrid/>
     <CardSlider isOpen = {isCardOpen} isClose ={()=>setIsCardOpen(false)} />
    </>
  )
}

export default App
