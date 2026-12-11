import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {


  return (
    <div className="container py-5">
      <h1 className="mb-4">Our Products</h1>
      <div className="row g-4">
{products.map((product) => (
  <div className="col-md-6 col-lg-3" key={product.id}>
    <ProductCard product={product} />
  </div>
))}
      </div>
    </div>
      
  );
}

export default Products;