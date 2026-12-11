import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { createProduct } from "../features/products/productsSlice";


function ProductCreateDemo(){
    const dispatch = useDispatch();
    const {creating,createError,success} = useSelector((state) => state.products);
    const [form,setForm] = useState({
        title:"",
        price:"",
        description:"",
        category:""
    });

function handleChange(e){
    setForm({
        ...form,
        [e.target.name]:[e.target.value],
    });

}
function handleSubmit(e){
    e.preventDefault();
    dispatch(createProduct({
        ...form,
        price:Number(form.price)
    }));
}
return(
<div className="container py-4">
<h2 className="text-center text-success">Create Product</h2>
{success && (<div className="alert alert-success">Product Created Successfully</div> ) }
{createError && (<div className="alert alert-danger">{createError}</div> )}
<form onSubmit={handleSubmit}>
    <div className="mb-3">
        <label htmlFor="title"className="form-label">Title</label>
        <input type="text"name="title"className="form-control"value={form.title}onChange={handleChange} required />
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

          <input
            type="text"
            name="category"
            className="form-control"
            value={form.category}
            onChange={handleChange}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={creating}
        >
          {creating ? "Creating..." : "Create Product"}
        </button>
</form>
</div>
);

}
export default ProductCreateDemo;