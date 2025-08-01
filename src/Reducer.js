import { createReducer, createSlice } from "@reduxjs/toolkit";


let obj ={
    cartItems : []
}

let cartReducer = createSlice({
    name : "card",
    initialState : obj,
    reducers : {
        addtoCart : (state,action)=>{

            state.cartItems.push(action.payload)
        },
    removeFromCart : (state,action)=>{
        state.cartItems.splice(action.payload , 1)
    }
    }

})
 export const{addtoCart ,removeFromCart} = cartReducer.actions;
export default cartReducer.reducer

