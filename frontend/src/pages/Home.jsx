import { useNavigate } from "react-router-dom";
import ReduxCounter from "../components/ReduxCounter";
import CartDemo from "../components/CartDemo";
import AsyncProducts from "../components/AsyncProducts";
import ProductCreateDemo from "../components/ProductCreateDemo";

function Home() {

const navigate = useNavigate();

function handleExplore(){
  navigate("/products")
}


  return (
    <div className="container py-5">
      <h1>Welcome to Our Ecommerce Store</h1>
      <p>Discover our latest products.</p>
      <button onClick={handleExplore} className="btn btn-dark">Explore</button>
      <ReduxCounter />
      <CartDemo />
      <AsyncProducts />
      <ProductCreateDemo />
    </div>
  );
}

export default Home;