import React, { useReducer, useState, useEffect } from "react";
import { AppContext } from "./AppContext";



const AppProvider = ({children}) => {
    let InitialValue = [];
try {
  const storedCart = localStorage.getItem("cart");
  InitialValue = storedCart ? JSON.parse(storedCart) : [];
} catch (error) {
  InitialValue = [];
}
    const CartReducer = (state, action) => {
        switch (action.type) { 
            case "Add_To_Cart":{
                const existingCart = state.findIndex(item => item.id === action.payload.id)
                if (existingCart === -1){
                    const newItem = {...action.payload, quantity : 1}
                    return [...state, newItem]
                }else{
                    const UpdatedCart = state[existingCart];
                    UpdatedCart.quantity += 1;

                    return[...state]; 
                }
            }
        case "Remove_from_cart":{
          return state.filter(item => item.id !== action.payload);
        }

          case "INCREASE_QUANTITY":{
             return state.map((item)=>{
                return item.id === action.payload ?
                 {...item, quantity: item.quantity + 1}: item;
             });
            }

            case "DECREASE_QUANTITY":{
                return state.map((item)=>{
                    return item.id === action.payload 
                    ? {...item, quantity : item.quantity > 1 ? item.quantity -1  : 1 }
                    : item;
                })
                .filter((item) => item.quantity > 0)
            }
          default: 
            return state;
        }  
    };
    const [cart, dispatch] = useReducer(CartReducer, InitialValue);
    console.log(cart)
    useEffect(()=>{
        localStorage.setItem("cart", JSON.stringify(cart))
    },[cart])
  return (
    <>
       <AppContext.Provider value={{cart, dispatch}} >
           {children}
       </AppContext.Provider>
    </>
  )
}
 
export default AppProvider

