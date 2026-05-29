// src/components/ProductCard.jsx

import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card product-card h-100 shadow-sm border-0">
      {/* Product Image */}
      <img
        src={product.image}
        className="card-img-top product-image"
        alt={product.name}
      />

      {/* Product Details */}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{product.name}</h5>

        <p className="text-muted mb-2">{product.category}</p>

        <div className="d-flex justify-content-between align-items-center mt-auto">
          <h6 className="text-success fw-bold mb-0">
            ₹{product.price}
          </h6>

          <button
            className="btn btn-success px-3"
            onClick={() => addToCart(product)}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;