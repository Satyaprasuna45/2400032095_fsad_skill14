import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{ background: "#333", padding: "10px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h3>MyApp</h3>
      <div>
        {user ? (
          <>
            <Link to="/home">Home</Link> |{" "}
            <Link to="/profile">Profile</Link> |{" "}
            <button onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link> | <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;