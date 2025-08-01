import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import RestaurantsSpecification from "./components/RestaurantsSpecification";
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Cart from "./components/Cart";
import Dishes from "./components/Dishes";
import SearchRestaurants from "./components/SearchRestaurants";
function App() {


  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
<Route  path = "/" element = {<Home/>}   />
<Route path = "/restaurant/:id" element = {<RestaurantsSpecification/>}/>
<Route path="/dishes" element ={<Dishes/>}/>
<Route path ="/card" element ={<Cart/>} />
<Route path="/searchrestaurants" element={<SearchRestaurants/>} />

    </Routes>
    
    </BrowserRouter>
    </>
  );
}

export default App;
