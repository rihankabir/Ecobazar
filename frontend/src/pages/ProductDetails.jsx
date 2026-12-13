import { useParams, Link } from "react-router-dom";
import { useGetProductQuery } from "../api/productsApi";

function ProductDetails() {
  const { id } = useParams();

  const productId = Number(id);

  const isValidId = Number.isInteger(productId) && productId > 0;

  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetProductQuery(productId, {
    skip: !isValidId,
  });

  if (!isValidId) {
    return (
      <div className="container py-4">
        <h3>Invalid product ID</h3>

        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />

        <p className="mt-3">Loading product details...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">
          {error?.data?.message || error?.error || "Failed to load product"}
        </div>

        <button className="btn btn-primary me-2" onClick={refetch}>
          Retry
        </button>

        <Link to="/products" className="btn btn-secondary">
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product || !product.id) {
    return (
      <div className="container py-4">
        <h3>Product not found</h3>

        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row g-5">
        <div className="col-md-6">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid w-100"
            style={{
              height: "400px",
              objectFit: "contain",
            }}
          />
        </div>

        <div className="col-md-6">
          <h2>{product.title}</h2>

          <p className="text-muted">Category: {product.category}</p>

          <h3 className="text-success">${product.price}</h3>

          <p>Rating: {product.rating?.rate ?? "N/A"}</p>

          <p>Reviews: {product.rating?.count ?? 0}</p>

          <hr />

          <h5>Description</h5>

          <p>{product.description}</p>

          <Link to="/products" className="btn btn-outline-secondary">
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
