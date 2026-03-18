import {createSlice} from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name: 'cart',
    status: 'idle',
    initialState: {
        items: [],
        error: null,
    },
    reducers: {
        addProduct: (state, action) => {
            const exsistingItem = state.items.find(item => item.id === action.payload.id);

            if (exsistingItem) {
                exsistingItem.count += 1;
            } else {
                state.items.push({...action.payload, count: 1});
            }
        },
        deleteProduct: (state, action) => {
            const exsistingItem = state.items.find(item => item.id === action.payload.id);

            if (exsistingItem) {
                exsistingItem.count -= 1;
            } else {
                state.items.push({...action.payload, count: 1});
            }
            state.items = state.items.filter(item => item.count > 0)
        },

        deleteAll: (state, action) => {
            const exsistingItem = state.items.find(item => item.id === action.payload.id);
            exsistingItem.count = 0;
            state.items = state.items.filter(item => item.count > 0)
        }
    },

})

export const {addProduct, deleteProduct, deleteAll} = cartSlice.actions;
export default cartSlice.reducer;