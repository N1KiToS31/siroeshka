import {configureStore} from "@reduxjs/toolkit";
import cartSlice from "./cartSlice.js";
import catalogSlice from "../catalog/catalogSlice.js";

export const store = configureStore(
    {
        reducer: {
         cart: cartSlice,
         catalog: catalogSlice
        }
    }
)