import { useGetProductsQuery } from "../api/productsApi";

function RTKProducts() {
  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetProductsQuery();

  if (isLoading) {
    return (
      <div className="container py-4 bg-yellow">
        <p className="text-center text-success">Loading Products...</p>{" "}
      </div>
    );
  }
  if (isError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">
          {error?.data?.message || error?.error || "Failed To Load Products"}
        </div>
        <button className="btn btn-secondary" onClick={refetch}>
          Retry
        </button>
      </div>
    );
  }
  return (
    <div className="container py-4">
      <h2 className="text-center text-success mb-3">RTK QUERY PRODUCTS</h2>
      <p>Total Products: {products.length}</p>
      {products.length === 0 && (
        <p className="text-danger text-center">No Products Found</p>
      )}
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-lg-3 col-md-4" key={product.id}>
            <div className="card h-100">
              <img
                src={product.image}
                alt={product.title}
                className="card-img-top p-3"
                style={{
                  height: "200px",
                  objectFit: "contain",
                }}
              />
              <div className="card-body">
                <h6 className="card-title">{product.title}</h6>
                <p className="text-primary">${product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-danger" onClick={refetch}>
        Refresh
      </button>
    </div>
  );
}
export default RTKProducts;
