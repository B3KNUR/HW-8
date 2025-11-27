import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { doLogin } from "../firebase/firebaseAuth";
import Spinner from "../components/Spinner/Spinner";
import ErrorBox from "../components/ErrorBox/ErrorBox";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setError("");
    setLoading(true);
    try {
      await doLogin(email, password);
      navigate("/profile");
    } catch (err) {
      setError("Wrong email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1 className="login-title">Enter</h1>

      {error && <ErrorBox message={error} />}
      {loading && <Spinner />}

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="email"
          placeholder="Email"
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading} className="login-button">
          Login
        </button>
      </form>

      <div className="login-link">
        No account? <Link to="/signup">Registration</Link>
      </div>
    </div>
  );
}

export default Login;