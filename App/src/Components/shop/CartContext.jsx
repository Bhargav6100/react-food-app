import { createContext,useReducer, useState } from "react";

const CartContext = createContext({
    items:[],
    progress:' ',
    addItem:(item)=>{},
    removeItem:(id)=>{},
    openCart:()=>{},
    closeCart:()=>{},
    openCheckOut:()=>{},
    closeCheckOut:()=>{}
});


function cartReducer(state,action){
    if(action.type==="ADD_ITEM"){
    const existingItemIndex=state.items.findIndex((item)=>item.id===action.item.id);
     const updatedItems=[...state.items];  
    if(existingItemIndex>-1){
        const itemToUpdate=state.items[existingItemIndex];
         const updationInThatItem={
            ...itemToUpdate,
            quantity: itemToUpdate.quantity+1 
         };  
         updatedItems[existingItemIndex]=updationInThatItem;
    }
    
     else{
        updatedItems.push({...action.item,quantity:1});
     }
     return {...state,items:updatedItems}
      }
      if(action.type==="REMOVE_ITEM"){
         const existingItemIndex=state.items.findIndex((item)=>item.id===action.id);
         const updatedItems=[...state.items];
         const itemAtIndex = updatedItems[existingItemIndex];
         if(itemAtIndex.quantity>1){
            const updateInThatItem={
                ...itemAtIndex,
                quantity:itemAtIndex.quantity-1
            };
            updatedItems[existingItemIndex]=updateInThatItem;
         }
         else{
            updatedItems.splice(existingItemIndex,1);
         }
         return {...state,items:updatedItems};
      }
      return state;
}
export function CartContextProvider({children}){
  const[cart,dispatchAction]=useReducer(cartReducer,{items:[]});
  const [cartState,setCartState]=useState('');
  
  function addItem(item){
    dispatchAction({type:'ADD_ITEM',item})
  }
  function removeItem(id){
    dispatchAction({type: 'REMOVE_ITEM',id})
  }
  function openCart(){
   setCartState('open')
  }
  function closeCart(){
   setCartState('')
  }
  function openCheckOut(){
   setCartState('openCheckOut')    
  }
  function closeCheckOut(){
   setCartState('')
  }
  const cartContext={
    items:cart.items,
    progress:cartState,
    addItem,
    removeItem,
    openCart,
    closeCart,
    openCheckOut,
    closeCheckOut
};
    return <CartContext.Provider value={cartContext}>{children}</CartContext.Provider>;
}
export default CartContext;