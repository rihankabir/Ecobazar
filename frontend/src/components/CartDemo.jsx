import { useSelector, useDispatch } from "react-redux";

import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "../features/cart/cartSlice";

function CartDemo() {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalQuantity = useSelector(
    (state) => state.cart.totalQuantity
  );

  const product = {
    id: 101,
    name: "Samsung Galaxy S25",
    price: 85000
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (

    <div className="card p-4 shadow-sm mt-4">

      <h2>Redux Cart Demo</h2>

      <h5>{product.name}</h5>

      <p>
        Price: ৳{product.price.toLocaleString("en-BD")}
      </p>

      <button
        className="btn btn-primary mb-3"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>

      <hr />

      <h5>Total Quantity: {totalQuantity}</h5>

      <h5 className="mt-3">Cart Items:</h5>

      {cartItems.length === 0 ? (

        <p>Your cart is empty.</p>

      ) : (

        cartItems.map((item) => (

          <div
            key={item.id}
            className="border-bottom py-3"
          >

            <div className="d-flex justify-content-between">

              <div>
                <strong>{item.name}</strong>

                <p className="mb-1">
                  Price: ৳{item.price.toLocaleString("en-BD")}
                </p>
              </div>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>

            </div>

            <div className="d-flex align-items-center gap-3 mt-2">

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                −
              </button>

              <strong>{item.quantity}</strong>

              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>

            </div>

            <p className="mt-2 mb-0">
              Item total: ৳
              {(item.price * item.quantity).toLocaleString("en-BD")}
            </p>

          </div>

        ))

      )}

      <hr />

      <h5>
        Subtotal: ৳{subtotal.toLocaleString("en-BD")}
      </h5>

      <button
        className="btn btn-secondary mt-3"
        onClick={() => dispatch(clearCart())}
      >
        Clear Cart
      </button>
    </div>

  );

}

export default CartDemo;