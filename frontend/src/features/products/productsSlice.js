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
//Update product
export const updateProduct = createAsyncThunk(
    "products/updateProduct",
    async({id,productData}) => {

const response = await fetch(`https://fakestoreapi.com/products/${id}`,{
    method: "PUT",
    headers: {
        "Content-Type":"application/json",
    },
    body: JSON.stringify(productData)
});
if(!response.ok){
    throw new Error("Failed to update Product")
}
const data = await response.json();
return{...data,id};

    }
);
//Delete product
export const deleteProduct = createAsyncThunk(
    "products/deleteProduct",
    async (id) => {
        const response = await fetch( `https://fakestoreapi.com/products/${id}`,
{
    method: "DELETE"
}

        );
        if(!response.ok){
            throw new Error("Failed to delete Product")
        }

        return id;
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

    updating:false,
    updateError:null,

    deleting:false,
    deleteError:null,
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
//Update product
.addCase(updateProduct.pending, (state) => {
state.updating = true;
state.updateError = null;
})
.addCase(updateProduct.fulfilled, (state,action) => {
    state.updating = false;
    const index = state.items.findIndex((product) => product.id === action.payload.id);
    if(index !== -1){
        state.items[index] = {
            ...state.items[index],
            ...action.payload
        }
    }
})
.addCase(updateProduct.rejected, (state,action) => {
    state.updating = false;
    state.updateError = action.error.message;
})
//Delete Product
.addCase(deleteProduct.pending, (state) => {
    state.deleting = true;
    state.deleteError = null;
})
.addCase(deleteProduct.fulfilled, (state,action) => {
    state.deleting = false;
    state.items = state.items.filter((product) => product.id !== action.payload);
})
.addCase(deleteProduct.rejected, (state,action) => {
    state.deleting = false;
    state.deleteError = action.error.message
})



}


})
export default productsSlice.reducer;