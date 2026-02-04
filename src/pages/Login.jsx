import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import authImage from "../assets/registerimage.png";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home");
  };

  return (
    <div className="auth-wrapper">
      {/* Left Image Section */}
      <div
        className="auth-image"
        style={{ backgroundImage: `url(${authImage})` }}
      >
        <h1>Welcome Back 👋</h1>
        <p>Login to continue your journey</p>
      </div>

      {/* Right Form Section */}
      <div className="auth-form">
        <h2>Login</h2>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button onClick={handleLogin}>Login</button>

        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
