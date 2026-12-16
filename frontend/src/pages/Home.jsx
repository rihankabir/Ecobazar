import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  function handleExplore() {
    navigate("/products");
  }

  return (
    <div className="container py-5">
      <h1>Welcome to Our Ecommerce Store</h1>
      <p>Discover our latest products.</p>
      <button onClick={handleExplore} className="btn btn-dark">
        Explore
      </button>
    </div>
  );
}

export default Home;
