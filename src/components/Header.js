import React from 'react'
import {Link} from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
 let cartItems = useSelector((state)=>{
    return state.cartItems
  });
 
 
 
 return (
<div id="header">
<Link to = "/" ><b>Foodeezy </b></Link>
        <Link to ="/dishes" ><b><i class="fa-solid fa-bowl-food"></i>Search Dishes</b></Link>
       <Link to="/searchrestaurants" ><b ><i class="fa-solid fa-hotel"></i>Search Restaurents</b></Link>
        <Link to = "/card" ><b><i class="fa-solid fa-cart-shopping"></i>Cart - {cartItems.length}</b></Link>  



        </div>
        )
}

export default Header