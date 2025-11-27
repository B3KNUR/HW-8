import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { doLogout } from "../firebase/firebaseAuth";
import "./NavBar.css";

function NavBar() {
  const { currentUser } = useAuth();

  const handleLogout = async (e) => {
    e.preventDefault();
    await doLogout();
  };

  return (
    <nav className="nav">
      <ul className="nav-list">
        <li><NavLink to="/" className="nav-link">Home</NavLink></li>
        <li><NavLink to="/about" className="nav-link">About</NavLink></li>
        <li><NavLink to="/products" className="nav-link">Products</NavLink></li>

        {!currentUser ? (
          <>
            <li><NavLink to="/login" className="nav-link">Login</NavLink></li>
            <li><NavLink to="/signup" className="nav-link">Signup</NavLink></li>
          </>
        ) : (
          <>
            <li><NavLink to="/profile" className="nav-link">Profile</NavLink></li>
            <li>
              <button onClick={handleLogout} className="nav-link nav-logout">
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default NavBar;