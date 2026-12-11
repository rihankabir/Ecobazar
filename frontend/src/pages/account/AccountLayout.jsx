import {NavLink, Outlet} from "react-router-dom";

function AccountLayout(){

return(
<div className="container py-5">
       <h2 className="mb-4">My Account</h2>
<div className="row">
<div className="col-md-3">
  <div className="d-flex gap-3 mb-4 flex-wrap flex-column text-decoration-none">

        <NavLink to="/account" className={({ isActive }) =>
                  isActive ? "nav-ac active" : "nav-link"
                } end>
          Dashboard
        </NavLink>

        <NavLink to="/account/orders" className={({ isActive }) =>
                  isActive ? "nav-ac active" : "nav-link"
                }>
          My Orders
        </NavLink>

        <NavLink to="/account/profile"className={({ isActive }) =>
                  isActive ? "nav-ac active" : "nav-link"
                }>
          My Profile
        </NavLink>

      </div></div>
      <div className="col-md-9">
 <Outlet />
      </div>
</div>

     
</div>

);

}
export default AccountLayout;