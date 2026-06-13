import { Link } from "react-router-dom";
import { FaShoppingBasket, FaShoppingCart, FaUser } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <nav className="navbar">
      <div className="logo">
        <FaShoppingBasket className="logo-icon" />
        <h2>Grocery Hub</h2>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/cart">Cart</Link>
        </li>
        <li>
          <Link to="/orders">Orders</Link>
        </li>
      </ul>

      <div className="nav-icons">
        <Link to="/cart" className="icon-box">
          <FaShoppingCart />
        </Link>

        {user ? (
          <>
            <span style={{ fontWeight: "700", color: "#17174f", marginRight: "12px" }}>
              Hi, {user.name}
            </span>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/";
              }}
              style={{
                border: "none",
                padding: "10px 18px",
                borderRadius: "30px",
                background: "#17174f",
                color: "white",
                cursor: "pointer",
                fontWeight: "700"
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="icon-box">
            <FaUser />
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;