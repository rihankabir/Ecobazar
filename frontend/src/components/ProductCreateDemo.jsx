import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { createProduct } from "../features/products/productsSlice";

function ProductCreateDemo() {
  const dispatch = useDispatch();

  const { creating, createError, success } = useSelector(
    (state) => state.products,
  );

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const result = await dispatch(
        createProduct({
          ...form,
          price: Number(form.price),
        }),
      ).unwrap();

      console.log("Created product:", result);

      // Clear form after successful submission
      setForm({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
      });
    } catch (error) {
      console.log("Submission failed:", error);
    }
  }

  return (
    <div className="container py-4">
      <h2>Create Product</h2>

      {success && (
        <div className="alert alert-success">Product created successfully!</div>
      )}

      {createError && <div className="alert alert-danger">{createError}</div>}

      <form onSubmit={handleSubmit}>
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

        <div className="mb-3">
          <label className="form-label">Description</label>

          <textarea
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>

          <select
            name="category"
            className="form-select"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelery</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL</label>

          <input
            type="url"
            name="image"
            className="form-control"
            value={form.image}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={creating}>
          {creating ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}

export default ProductCreateDemo;
