import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// GET products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch products",
      );
    }
  },
);

// POST product
export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (productData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "https://fakestoreapi.com/products",
        productData,
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to create product",
      );
    }
  },
);

// PUT product
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `https://fakestoreapi.com/products/${id}`,
        productData,
      );

      return { ...response.data, id };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to update product",
      );
    }
  },
);

// DELETE product
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);

      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete product",
      );
    }
  },
);

const productsSlice = createSlice({
  name: "products",

  initialState: {
    items: [],
    loading: false,
    error: null,

    creating: false,
    createError: null,
    success: false,

    updating: false,
    updateError: null,

    deleting: false,
    deleteError: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // GET
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // POST
      .addCase(createProduct.pending, (state) => {
        state.creating = true;
        state.createError = null;
        state.success = false;
      })

      .addCase(createProduct.fulfilled, (state, action) => {
        state.creating = false;
        state.items.push(action.payload);
        state.success = true;
      })

      .addCase(createProduct.rejected, (state, action) => {
        state.creating = false;
        state.createError = action.payload || action.error.message;
      })

      // PUT
      .addCase(updateProduct.pending, (state) => {
        state.updating = true;
        state.updateError = null;
      })

      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updating = false;

        const index = state.items.findIndex(
          (product) => product.id === action.payload.id,
        );

        if (index !== -1) {
          state.items[index] = {
            ...state.items[index],
            ...action.payload,
          };
        }
      })

      .addCase(updateProduct.rejected, (state, action) => {
        state.updating = false;
        state.updateError = action.payload || action.error.message;
      })

      // DELETE
      .addCase(deleteProduct.pending, (state) => {
        state.deleting = true;
        state.deleteError = null;
      })

      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.deleting = false;

        state.items = state.items.filter(
          (product) => product.id !== action.payload,
        );
      })

      .addCase(deleteProduct.rejected, (state, action) => {
        state.deleting = false;
        state.deleteError = action.payload || action.error.message;
      });
  },
});

export default productsSlice.reducer;
