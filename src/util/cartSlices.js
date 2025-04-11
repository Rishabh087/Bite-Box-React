import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name : "cart" ,
    initialState : {
        items : []
    } ,
    reducers : {
        addItem : (state , action ) =>{
        //  here action hold what we pass and state holds initial state
        state.items.push(action.payload);
        } ,

        clearCart : (state) => {
          state.items = []   ;
        } ,

        removeItem : (state , action) =>{
      state.items.pop() ;
        }


    }


})
//exporting actions
export const {addItem , removeItem , clearCart} =  cartSlice.actions ;

// for exporting reducers 
export default cartSlice.reducer ; 