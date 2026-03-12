import {createSlice} from "@reduxjs/toolkit"
const cartSlice = createSlice({
    name : 'cart',
    initialState: {
        items: []

    },
    reducers:{
        addItem : (state, action)=>{
         state.items.push(action.payload)
        },
        removeItem :(state, action)=>{
            state.items.pop();                      //remove 1 item from the top
        },
        clearCart: (state, action)=>{
            state.items.length = 0;
        }
    }
});
export const {addItem, removeItem,clearCart} = cartSlice.actions;
export default cartSlice.reducer;