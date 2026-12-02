import React from 'react'
import { useProduct } from '../context/ProductContext'

function Cart() {

  const {cart, 
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartTotal,
        cartCount} = useProduct();
  return (
    <div>
      {(cart === null)?(<p>Cart is empty</p>):
      (cart.map((item)=>(
        <div>
          <h1>{item.name}</h1>
        </div>
      )))}
    </div>
  )
}

export default Cart
