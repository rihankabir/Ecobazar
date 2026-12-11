import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  fetchProducts,
  updateProduct,
  deleteProduct,
} from "../features/products/productsSlice";

function AsyncProducts() {
  const dispatch = useDispatch();

  const {
    items,
    loading,
    error,
    updating,
    updateError,
    deleting,
    deleteError,
  } = useSelector((state) => state.products);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    price: "",
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  function handleEdit(product) {
    setEditingId(product.id);

    setForm({
      title: product.title,
      price: product.price,
    });
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();

    const product = items.find(
      (item) => item.id === editingId
    );

    if (!product) return;

    const result = await dispatch(
      updateProduct({
        id: editingId,
        productData: {
          ...product,
          ...form,
          price: Number(form.price),
        },
      })
    );

    if (updateProduct.fulfilled.match(result)) {
      setEditingId(null);
    }
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure?")) {
      dispatch(deleteProduct(id));
    }
  }

  if (loading) {
    return <h4>Loading products...</h4>;
  }

  if (error) {
    return (
      <div className="container py-4">
        <p className="text-danger">{error}</p>

        <button
          className="btn btn-primary"
          onClick={() => dispatch(fetchProducts())}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2>Manage API Products</h2>

      <p>Total Products: {items.length}</p>

      {updateError && (
        <div className="alert alert-danger">
          {updateError}
        </div>
      )}

      {deleteError && (
        <div className="alert alert-danger">
          {deleteError}
        </div>
      )}

      {editingId !== null && (
        <form
          onSubmit={handleUpdate}
          className="border rounded p-3 mb-4"
        >
          <h4>Edit Product</h4>

          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              type="text"
              name="title"
              className="form-control"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>

            <input
              type="number"
              name="price"
              className="form-control"
              value={form.price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success me-2"
            disabled={updating || deleting}
          >
            {updating ? "Updating..." : "Update"}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            disabled={updating}
            onClick={() => setEditingId(null)}
          >
            Cancel
          </button>
        </form>
      )}

      {items.length === 0 && (
        <p>No products found.</p>
      )}

      <div className="row g-4">
        {items.map((product) => (
          <div
            className="col-md-4 col-lg-3"
            key={product.id}
          >
            <div className="card h-100">
              <div className="card-body">
                <h6>{product.title}</h6>

                <p className="text-primary">
                  ${product.price}
                </p>

                <button
                  className="btn btn-warning btn-sm me-2"
                  disabled={updating || deleting}
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  disabled={
                    deleting ||
                    updating ||
                    editingId === product.id
                  }
                  onClick={() => handleDelete(product.id)}
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AsyncProducts;