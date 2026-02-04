import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import authImage from "../assets/registerimage.png";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/home");
  };

  return (
    <div className="auth-wrapper">
      {/* Left Image Section */}
      <div
        className="auth-image"
        style={{ backgroundImage: `url(${authImage})` }}
      >
        <h1>Join Us 🚀</h1>
        <p>Create an account to get started</p>
      </div>

      {/* Right Form Section */}
      <div className="auth-form">
        <h2>Register</h2>

        <input type="text" placeholder="Username" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button onClick={handleRegister}>Sign Up</button>

        <p>
          Already registered? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
