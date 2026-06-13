import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-title">
            Grocery <span>Hub</span>
          </h2>

          <p className="footer-text">
            Connecting customers directly with our central warehouse
            for fresh groceries, lower prices and faster delivery.
          </p>
        </div>

        <div className="footer-section">
          <h2 className="footer-heading">
            Contact Us
          </h2>

          <div className="footer-contact">
            <p>+91 XXXXX XXXXX</p>
            <p>support@groceryhub.com</p>
            <p>Lucknow, India</p>
          </div>
        </div>

        <div className="footer-section">
          <h2 className="footer-heading">
            Quick Links
          </h2>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>

      </div>

      <hr className="footer-line" />

      <div className="footer-bottom">
        Created By <span>Grocery Hub Team</span> | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;