import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


//async api request
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",

async () => {

const response = await fetch("https://fakestoreapi.com/products");
if(!response.ok){
    throw new Error("Failed To Fetch Products");
}
const data  = response.json();
return data;

}

);

//POST PRODUCT
export const createProduct = createAsyncThunk(
    "products/createProduct",
    async (productData) => {
        const response = await fetch(
            "https://fakestoreapi.com/products",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                },
                body:JSON.stringify(productData)
            }
        );
        if(!response.ok){
            throw new Error("Failed to create product")
        }
        return await response.json()
    }
);







const productsSlice = createSlice({

name:"products",

initialState: {
    items: [],
    loading:false,
    error: null,

    creating:false,
    createError:null,
    success:false,
},
reducers:{},
extraReducers: (builder) => {
builder

//Request Started
.addCase(fetchProducts.pending, (state) => {state.loading = true;
    state.error = null;
})
//Request Successfull
.addCase(fetchProducts.fulfilled, (state,action) => {
state.loading = false;
state.items = action.payload;
})
//Request failder
.addCase(fetchProducts.rejected, (state,action) => {
    state.loading = false;
    state.error = action.error.message;
})
//post request
.addCase(createProduct.pending, (state) => {
    state.creating = true;
    state.createError = null;
    state.success = false;
})
.addCase(createProduct.fulfilled, (state,action) => {
    state.creating = false;
    state.items.push(action.payload);
    state.success = true;
})
.addCase(createProduct.rejected, (state,action) => {
    state.creating = false;
    state.createError = action.error.message;
})

}


})
export default productsSlice.reducer;