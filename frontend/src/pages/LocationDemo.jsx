import { useLocation } from "react-router-dom";

function LocationDemo() {

  const location = useLocation();

  return (
    <div className="container py-5">

      <h2>Current Location</h2>

      <p>
        Current pathname: {location.pathname}
      </p>

      <p>
        Current search: {location.search || "No query parameters"}
      </p>

    </div>
  );
}

export default LocationDemo;