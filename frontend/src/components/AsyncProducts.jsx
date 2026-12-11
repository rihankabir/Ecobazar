import { useEffect } from "react";

import { useSelector, useDispatch } from "react-redux";

import { fetchProducts } from "../features/products/productsSlice";

function AsyncProducts() {

  const dispatch = useDispatch();

  const { items, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {

    dispatch(fetchProducts());

  }, [dispatch]);

  if (loading) {
    return (
      <div className="container py-4">
        <h4 className="text-success">Loading products...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <p className="text-danger">{error}</p>
      </div>
    );
  }

  return (

    <div className="container py-4">

      <h2>Products From API</h2>

      <div className="row g-4">

        {items.map((product) => (

          <div className="col-md-4 col-lg-3" key={product.id}>

            <div className="card h-100">

              <div className="card-body">

                <h6>{product.title}</h6>

                <p className="text-primary">
                  ${product.price}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default AsyncProducts;