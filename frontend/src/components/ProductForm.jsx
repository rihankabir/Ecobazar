function ProductForm() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const product = {
      name: formData.get("name"),
      price: formData.get("price"),
      category: formData.get("category"),
    };

    console.log("New Product:", product);

    alert("Product submitted successfully!");

    event.target.reset();
  }

  return (
    <div className="card shadow-sm p-4">
      <h3 className="mb-3">Add New Product</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Product Name</label>

          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>

          <input
            type="number"
            name="price"
            className="form-control"
            placeholder="Enter price"
            min="0"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>

          <select name="category" className="form-select" required>
            <option value="">Select category</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Save Product
        </button>
      </form>
    </div>
  );
}

export default ProductForm;