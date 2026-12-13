import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        alt={product.title}
        className="card-img-top p-3"
        style={{
          height: "200px",
          objectFit: "contain",
        }}
      />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{product.title}</h6>

        <p className="text-muted">{product.category}</p>

        <h5 className="text-success">${product.price}</h5>

        <p>
          ⭐ {product.rating?.rate ?? "N/A"} ({product.rating?.count ?? 0}{" "}
          reviews)
        </p>

        <Link
          to={`/products/${product.id}`}
          className="btn btn-primary mt-auto"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
