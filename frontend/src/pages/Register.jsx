import { useNavigate } from "react-router-dom";

function Register() {

const navigate = useNavigate();

function handleRegister(event){
  event.preventDefault();
  alert("Registration Successfull");
  navigate("/login")
}


  return (
    <div className="container py-5">
      <h1 className="text-danger">Register Page</h1>
      <div className="row g-4 justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-5">
            <h2 className="text-center text-success mb-4">Register</h2>
            <form onSubmit={handleRegister}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Fullname</label>
                <input type="text" className="form-control" placeholder="Enter Your Name" required />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email"className="form-control" placeholder="Enter Your Email" required />
              </div>
              <div className="mb-3">
                <label htmlFor="password"className="form-label">
                  Password
                </label>
                <input type="password"className="form-control" placeholder="Enter Your Password" required />
              </div>
              <button type="submit" className="btn btn-secondary">Create An Account</button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;