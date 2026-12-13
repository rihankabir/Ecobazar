import ProductCard from "../components/ProductCard";
import { useGetProductsQuery } from "../api/productsApi";

function Products() {
  const {
    data: products = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetProductsQuery();

  if (isLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />

        <p className="mt-3">Loading products...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">
          {error?.data?.message || error?.error || "Failed to load products"}
        </div>

        <button className="btn btn-primary" onClick={refetch}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Our Products</h2>

        <button
          className="btn btn-outline-primary"
          onClick={refetch}
          disabled={isFetching}
        >
          {isFetching ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <p>Total Products: {products.length}</p>

      {products.length === 0 && <p>No products found.</p>}

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
