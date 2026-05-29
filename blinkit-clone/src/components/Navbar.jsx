import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg bg-success navbar-dark px-4 sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          Blinkit
        </Link>

        <div className="d-flex align-items-center gap-3">
          <input
            type="text"
            className="form-control search-box"
            placeholder="Search products..."
          />

          <Link to="/cart" className="cart-icon text-white">
            <FaShoppingCart size={24} />
            <span className="cart-badge">{cart.length}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;