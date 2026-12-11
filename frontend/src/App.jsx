import {BrowserRouter,Routes,Route} from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MainLayout from "./layouts/MainLayout";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";
import AccountLayout from "./pages/account/AccountLayout";
import AccountHome from "./pages/account/AccountHome";
import MyOrders from "./pages/account/MyOrders";
import MyProfile from "./pages/account/MyProfile";
import LocationDemo from "./pages/LocationDemo";



function App() {
 
  return (
  <>
  <BrowserRouter>
  <Routes>

    <Route element={<MainLayout />}>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/about"element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/products/:id" element={<ProductDetails />} />
<Route path="/location" element={<LocationDemo />} />
<Route element={<ProtectedRoute />}>

  <Route path="/cart" element={<Cart />} />

  <Route path="/account" element={<AccountLayout />}>

    <Route index element={<AccountHome />} />

    <Route path="orders" element={<MyOrders />} />

    <Route path="profile" element={<MyProfile />} />

  </Route>

</Route>
          <Route path="*" element={<NotFound />} />

</Route>
  </Routes>
  </BrowserRouter>
  
  </>
  );
}

export default App;