import { useState } from "react";
import { useCreateProductMutation } from "../../api/productsApi";

const initialForm = {
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
};

function ProductCreateForm() {
  const [form, setForm] = useState(initialForm);
  const [createProduct, { isLoading, isSuccess, isError, error, data }] =
    useCreateProductMutation();

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await createProduct({
        ...form,
        price: Number(form.price),
      }).unwrap();
      console.log("created product:", response);
      setForm(initialForm);
    } catch (error) {
      console.error("Creation failed:", error);
    }
  }
  return (
    <div className="container py-4">
      <h2 className="mb-4">Create Product</h2>
      {isSuccess && (
        <div className="alert alert-success">
          Product Created Successfully(demo); Product Id:{data?.id}
        </div>
      )}
      {isError && (
        <div className="alert alert-danger">
          {error?.data?.message || error?.error || "Failed to create product"}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Product Title
          </label>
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
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            type="number"
            name="price"
            className="form-control"
            onChange={handleChange}
            value={form.price}
            min="0.01"
            step="0.01"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
            rows="3"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            name="category"
            id=""
            className="form-select"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="electronics">Electronics</option>

            <option value="jewelery">Jewelry</option>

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
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}

export default ProductCreateForm;
