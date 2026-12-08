import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Products from './pages/Products'
import HomePage from './pages/HomePage'
import Cart from './pages/Cart'
import Mainlayout from './components/layout/Mainlayout'
import ProductDetail from './components/product/ProductDetail'
import ShopPage from './pages/ShopPage'

function App() {
  return (
    <BrowserRouter>
     <Routes>

      <Route path='/' element={<Mainlayout/>}>

        {/* productPage */}
        <Route path='/products' element={<Products/>}/>
        {/* Homepage */}
        <Route path='/' element={<HomePage/>}/>
       
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/shop' element={<ShopPage/>}/>
      </Route>

       {/* cartpage */}
        <Route path='/cart' element={<Cart/>}/>

     </Routes>
    </BrowserRouter>
  )
}

export default App
