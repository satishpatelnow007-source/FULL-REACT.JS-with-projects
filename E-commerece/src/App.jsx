import React from 'react'
import Home from './Screen/HOme'
import './index.css'
import ReactDOM from "react-dom/client";
import Wishlist from './Screen/Wishlist';
import Category from './Screen/Category';
import Cart from './Screen/Cart';
import Pdp from './Screen/Pdp';
import {Routes, Route} from "react-router-dom"
import Theme from './ThemeContext/Theme';


const App = () => {
  return (
  <Theme>
     <Routes>
     <Route path='/' element={<Home />}/>
      <Route path='/cart' element={<Cart />}/>
       <Route path="/product/:id" element={<Pdp />} />
       <Route path='/wishlist' element={<Wishlist />}/>
        <Route path='/category/:slug' element={<Category />}/>
         
   </Routes>
  </Theme>
  )
}

export default App
