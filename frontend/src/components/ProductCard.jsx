import {Link} from "react-router-dom";

function ProductCard({product}){

    return(
      <div className="card h-100 shadow-sm">
<div className="card-body d-flex flex-column">
    <h5 className="card-title">{product.name}</h5>
    <p className="text-muted">Brand:{product.brand}</p>
    <h6 className="text-primary">${product.price}</h6>
    <Link to={`/products/${product.id}`}  className="btn btn-primary mt-auto">View Details</Link>
</div>
      </div>
            
    );
}
export default ProductCard;