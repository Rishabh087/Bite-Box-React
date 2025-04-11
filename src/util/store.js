import { configureStore } from "@reduxjs/toolkit";
import cartSlices from "./cartSlices";

const store  = configureStore({
reducer : {
cart : cartSlices , 
}
}) ;  // we give here slice as in object 
export  default store  ;