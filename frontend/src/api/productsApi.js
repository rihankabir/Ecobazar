import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQuery } from "./baseQuery";

export const productsApi = createApi({
  reducerPath: "productsApi",

  baseQuery,

  tagTypes: ["Products", "Categories"],

  keepUnusedDataFor: 60,

  refetchOnMountOrArgChange: 60,

  refetchOnFocus: true,

  refetchOnReconnect: true,

  endpoints: (builder) => ({
    // GET products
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
              {
                type: "Products",
                id: "LIST",
              },
            ]
          : [
              {
                type: "Products",
                id: "LIST",
              },
            ],
    }),

    // GET categories
    getCategories: builder.query({
      query: () => "/products/categories",

      providesTags: ["Categories"],

      keepUnusedDataFor: 300,
    }),

    // GET single product
    getProduct: builder.query({
      query: (id) => `/products/${id}`,

      providesTags: (result, error, id) => [
        {
          type: "Products",
          id,
        },
      ],
    }),

    // POST product
    createProduct: builder.mutation({
      query: (productData) => ({
        url: "/products",
        method: "POST",
        body: productData,
      }),

      invalidatesTags: (result, error) =>
        error
          ? []
          : [
              {
                type: "Products",
                id: "LIST",
              },
            ],
    }),

    // PUT product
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
              {
                type: "Products",
                id,
              },
              {
                type: "Products",
                id: "LIST",
              },
            ],
    }),

    // DELETE product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, id) =>
        error
          ? []
          : [
              {
                type: "Products",
                id,
              },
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

  useLazyGetProductQuery,
} = productsApi;

export default productsApi;
