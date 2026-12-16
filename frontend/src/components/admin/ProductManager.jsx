import { useState } from "react";

import ProductCard from "../ProductCard";

import {
  useGetProductsQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../../api/productsApi";

function ProductManager() {
  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useGetProductsQuery();

  const [
    updateProduct,
    { isLoading: isUpdating, isError: isUpdateError, error: updateError },
  ] = useUpdateProductMutation();

  const [
    deleteProduct,
    { isLoading: isDeleting, isError: isDeleteError, error: deleteError },
  ] = useDeleteProductMutation();

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    price: "",
  });

  const [message, setMessage] = useState("");

  function handleEdit(product) {
    setMessage("");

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

    setMessage("");

    const existingProduct = products.find(
      (product) => product.id === editingId,
    );

    if (!existingProduct) return;

    try {
      const response = await updateProduct({
        id: editingId,

        productData: {
          ...existingProduct,
          ...form,
          price: Number(form.price),
        },
      }).unwrap();

      console.log("Updated product:", response);

      setMessage("Update request successful (demo).");

      setEditingId(null);
    } catch (error) {
      console.error("Update failed:", error);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) {
      return;
    }

    setMessage("");

    try {
      const response = await deleteProduct(id).unwrap();

      console.log("Deleted product:", response);

      setMessage("Delete request successful (demo).");
    } catch (error) {
      console.error("Delete failed:", error);
    }
  }

  if (isLoading) {
    return (
      <div className="container py-4 text-center">
        <div className="spinner-border text-primary" />
        <p>Loading products...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">Failed to load products.</div>

        <button className="btn btn-primary" onClick={refetch}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Manage Products</h2>

      {message && <div className="alert alert-success">{message}</div>}

      {isUpdateError && (
        <div className="alert alert-danger">
          {updateError?.data?.message ||
            updateError?.error ||
            "Failed to update product"}
        </div>
      )}

      {isDeleteError && (
        <div className="alert alert-danger">
          {deleteError?.data?.message ||
            deleteError?.error ||
            "Failed to delete product"}
        </div>
      )}

      {editingId !== null && (
        <form onSubmit={handleUpdate} className="border rounded p-4 mb-4">
          <h4>Edit Product</h4>

          <div className="mb-3">
            <label className="form-label">Product Title</label>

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
            disabled={isUpdating || isDeleting}
          >
            {isUpdating ? "Updating..." : "Update"}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            disabled={isUpdating}
            onClick={() => setEditingId(null)}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <div className="d-flex flex-column h-100">
              <div className="flex-grow-1">
                <ProductCard product={product} />
              </div>

              <div className="d-flex gap-2 mt-2">
                <button
                  className="btn btn-warning flex-fill"
                  onClick={() => handleEdit(product)}
                  disabled={isUpdating || isDeleting}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger flex-fill"
                  onClick={() => handleDelete(product.id)}
                  disabled={
                    isDeleting || isUpdating || editingId === product.id
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductManager;
