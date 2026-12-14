import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import { useGetProductsQuery, useGetCategoriesQuery } from "../api/productsApi";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "default";
  //fetch products
  const {
    currentData: products,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetProductsQuery(category === "all" ? undefined : category);
  //Fetch Categories
  const {
    data: categories = [],
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery();
  //UPDATE URL PARAMETERS
  function updateFilter(name, value) {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);
        if (value === "" || value === "all" || value === "default") {
          params.delete(name);
        } else {
          params.set(name, value);
        }
        return params;
      },
      {
        replace: name === "search",
      },
    );
  }
  //reset filter
  function handleReset() {
    setSearchParams({});
  }
  //search and sort products
  const filteredProducts = useMemo(() => {
    let result = [...(products || [])];
    const keyword = search.trim().toLowerCase();
    //search
    if (keyword) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(keyword),
      );
    }
    //sort
    switch (sort) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name_asc":
        result.sort((a, b) => a.title.localCompare(b.title));
        break;
      case "name_desc":
        result.sort((a, b) => b.title.localCompare(a.title));
        break;
      default:
        break;
    }
    return result;
  }, [products, search, sort]);
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-success">Our Products</h2>
        <button
          className="btn btn-outline-primary"
          onClick={refetch}
          disabled={isFetching}
        >
          {isFetching ? "Refreshing.." : "Refresh"}
        </button>
      </div>
      {/*FILTERS*/}
      <div className="row g-3 mb-4">
        {/* Search */}
        <div className="col-md-4">
          <label htmlFor="" className="form-label">
            Search Products
          </label>
          <input
            type="search"
            className="form-control"
            placeholder="Search Products..."
            value={search}
            onChange={(e) => updateFilter("search", e.target.value)}
          />
        </div>
        {/*Categories*/}
        <div className="col-md-3">
          <label htmlFor="" className="form-label">
            Category
          </label>
          <select
            name="category"
            id=""
            className="form-select"
            value={category}
            disabled={isCategoriesLoading}
            onChange={(e) => updateFilter("category", e.target.value)}
          >
            <option value="all">
              {isCategoriesLoading ? "Loading Categories..." : "All Categories"}
            </option>
            {categories.map((item) => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        {/* Sorting */}
        <div className="col-md-3">
          <label htmlFor="" className="form-label">
            Sort By
          </label>
          <select
            name="sort"
            id="sort"
            className="form-select"
            value={sort}
            onChange={(e) => updateFilter("sort", e.target.value)}
          >
            {" "}
            <option value="default">Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
          </select>
        </div>
        {/* Reset */}
        <div className="col-md-2 d-flex align-items-end">
          <button className="btn btn-secondary w-100" onClick={handleReset}>
            Reset Filters
          </button>
        </div>
      </div>
      {/* Category error */}
      {isCategoriesError && (
        <div className="alert alert-warning">
          Failed to Load Categories
          <button
            className="btn btn-sm btn-outline-dark ms-2"
            onClick={refetchCategories}
          >
            Retry
          </button>
        </div>
      )}
      {/* Product loading */}
      {isLoading || (isFetching && !products) ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />

          <p className="mt-3">Loading products...</p>
        </div>
      ) : isError && !products ? (
        <div className="alert alert-danger">
          {error?.data?.message || error?.error || "Failed to Load Products"}{" "}
          <button className="btn btn-sm btn-danger ms-2" onClick={refetch}>
            Retry
          </button>
        </div>
      ) : (
        <>
          {isError && (
            <div className="alert alert-warning">
              Refresh failed. Showing cached products.
            </div>
          )}
          <p className="text-muted">
            Showing {filteredProducts.length} of {""}
            {products?.length || 0}Products
          </p>
          {filteredProducts.length === 0 ? (
            <div className="alert alert-info">No Products Found</div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
export default Products;
