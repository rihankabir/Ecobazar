import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name:"cart",
    initialState:{
        items:[],
        totalQuantity: 0,
    },
    reducers: {
        addToCart: (state,action) => {
            const newItem = action.payload;
            const exitingItem = state.items.find((item) => item.id === newItem.id);
            if(exitingItem){
                exitingItem.quantity += 1;
            }else{
                state.items.push({
                    ...newItem,
                    quantity: 1
                });
            }
            state.totalQuantity += 1;
        },
increaseQuantity: (state,action) => {
const productId = action.payload;
const exitingItem = state.items.find((item) => item.id === productId);
if(exitingItem){
    exitingItem.quantity += 1;
    state.totalQuantity += 1;
}
},
decreaseQuantity: (state,action) => {

    const productId = action.payload;
      const existingItem = state.items.find(
        (item) => item.id === productId
      );

      if(existingItem){
        if(existingItem.quantity > 1){
existingItem.quantity -= 1;
state.totalQuantity -= 1;
        }else{
            state.items = state.items.filter((item) => item.id !== productId);
            state.totalQuantity -= 1;
        }
      }

},



removeFromCart: (state,action) => {
    const productId = action.payload;
    const exitingItem = state.items.find((item) => item.id === productId);
    if(exitingItem){
        state.totalQuantity -= exitingItem.quantity;
        state.items = state.items.filter((item) => item.id !== productId);
    }
},


        clearCart: (state) => {
            state.items = [];
            state.totalQuantity = 0;
        }
    }
})
export const {addToCart,removeFromCart, increaseQuantity,
  decreaseQuantity,clearCart} = cartSlice.actions;
export default cartSlice.reducer;