import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { doLogout } from "../firebase/firebaseAuth";
import Spinner from "../components/Spinner/Spinner";
import "./Profile.css";

function Profile() {
  const { currentUser, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !currentUser) {
      navigate("/login");
    }
  }, [currentUser, loading, navigate]);

  const handleLogout = async () => {
    await doLogout();
    navigate("/login");
  };

  if (loading) return <Spinner />;
  if (!currentUser) return null;

  return (
    <div className="profile-container">
      <h1 className="profile-title">Profile</h1>
      <div className="profile-info">
        <p><strong>Email:</strong> {currentUser.email}</p>
        <p><strong>UID:</strong> {currentUser.uid}</p>
      </div>
      <button onClick={handleLogout} className="profile-logout">
        Logout from account
      </button>
    </div>
  );
}

export default Profile;