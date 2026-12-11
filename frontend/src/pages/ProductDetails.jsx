import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails(){

    const {id} = useParams();
const product = products.find((item) => item.id === Number(id));

if(!product){
    return(
        <div className="container py-5">
<h2 className="text-danger text-center">Product Not Found</h2>
<Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
    );
}

    return (
<div className="container py-5">
    <h1 className="text-center text-danger">Product Details</h1>
    <h2>{product.name}</h2>
   <p>Brand: {product.brand}</p>

      <h3 className="text-primary">
        ${product.price.toLocaleString("en-US")}
      </h3>

      <p>{product.description}</p>

      <Link to="/products" className="btn btn-secondary">
        Back to Products
      </Link>
</div>

    );

}
export default ProductDetails;