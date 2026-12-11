import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {

  const {login} = useAuth();
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  function handleLogin(event){
    event.preventDefault();

if(email === "rihan@gmail.com" && password === "123456"){
  login();
  alert("Login Successfull");
  navigate("/Cart");
}else{
  alert("invalid email and password");
}

  }



  return (
    <div className="container py-5">
      <h1>Login Page</h1>
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Login</h2>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="emil"className="form-control" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter Your Email" required />

              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" className="form-control" value={password}onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required />
              </div>
              <button type="submit" className="btn btn-primary">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;