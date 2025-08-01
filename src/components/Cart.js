import React from 'react'
import { useSelector } from 'react-redux'
import { removeFromCart } from '../Reducer';
import { useDispatch } from 'react-redux';
function Cart() {
    let dispatch = useDispatch();
 let cartItems =    useSelector ((state)=>{
        return state.cartItems
    })
    console.log(cartItems)
   let cartPrice =  cartItems.reduce((acc,item,i)=>{
      return acc+item.Price
    },0)
  return (

    <>
    <h1 style={{marginTop:"100px" , textAlign:"center"}}>Cart Items </h1>
     <h3 style={{marginLeft:"100px" , textAlign:"center"}}>Price = {cartPrice}</h3>

    <div className="row row-cols-1 row-cols-sm-1 row-cols-md-3 g-4 ">
        {cartItems.map((item , index)=>{
            return <div class="card ">
  <div class="row g-0">
    <div class="col-md-4">
     
      <img src={item.Image} class="img-fluid rounded-start h-100" />
    </div>
    <div class="col-md-8">
      <div class="card-body">
        <h5 class="card-title">{item.Name}</h5>
        <p class="card-text">{item.Price} rupees </p>
        <button onClick={()=>{
            dispatch(removeFromCart(index))
        }}>Remove from cart</button>
      </div>
    </div>
  </div>
</div>
        })}
   
</div>
    </>
  )
}

export default Cart;