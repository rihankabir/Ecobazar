import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
  }),
  tagTypes: ["Products", "Categories"],

  endpoints: (builder) => ({
    // GET all products or products by category
    getProducts: builder.query({
      query: (category) =>
        category && category !== "all"
          ? `/products/category/${encodeURIComponent(category)}`
          : "/products",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Products",
                id,
              })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    //Get Categories
    getCategories: builder.query({
      query: () => "/products/categories",
      providesTags: ["Categories"],
    }),
    //Get Single Product
    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [
        {
          type: "Products",
          id,
        },
      ],
    }),
    //POST PRODUCT
    createProduct: builder.mutation({
      query: (productData) => ({
        url: "/products",
        method: "POST",
        body: productData,
      }),
      invalidatesTags: (result, error) =>
        error ? [] : [{ type: "Products", id: "LIST" }],
    }),
    //PUT PRODUCT
    updateProduct: builder.mutation({
      query: ({ id, productData }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: productData,
      }),
      invalidatesTags: (result, error, { id }) =>
        error
          ? []
          : [
              { type: "Products", id },
              {
                type: "Products",
                id: "LIST",
              },
            ],
    }),
    //DELETE PRODUCT
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) =>
        error
          ? []
          : [
              { type: "Products", id },
              {
                type: "Products",
                id: "LIST",
              },
            ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
