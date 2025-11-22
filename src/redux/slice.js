import { createSlice } from "@reduxjs/toolkit"

const initialSate = {
    value:0
}
 
const addToCart = createSlice({
    name : "Cart",
    initialState : initialSate,
    reducers : {
        addItem : (state)=>{
             state.value+=1;
        }
    }
})

export const {addItem} =addToCart.actions;
export default addToCart.reducer;