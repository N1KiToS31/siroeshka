import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk('cart/fetchProducts', async () => {
    const res = await fetch('http://localhost:3000/products');
    return res.json();
})

const catalogSlice = createSlice({
    name: 'catalog',
    status: 'idle',
    initialState: {
        items: [],
        error: null,
    },
    reducers: {
    },
    extraReducers:
        builder => {
            builder.addCase(fetchProducts.fulfilled, (state, action) => {
                state.items = action.payload;
                state.status = 'succeeded';
            })
            builder.addCase(fetchProducts.rejected, (state) => {
                state.status = 'failed';
            })
            builder.addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
        }
})

export default catalogSlice.reducer;