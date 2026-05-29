import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (
        <h4>Your cart is empty</h4>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center border p-3 rounded mb-3"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  width="80"
                  className="rounded"
                />

                <div>
                  <h5>{item.name}</h5>
                  <p className="mb-0">₹{item.price}</p>
                </div>
              </div>

              <button
                className="btn btn-danger"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="text-end mt-4">
            <h3>Total: ₹{total}</h3>
            <button className="btn btn-success px-4 mt-2">
              Proceed To Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;