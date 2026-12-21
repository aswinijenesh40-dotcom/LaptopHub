import { useNavigate } from "react-router-dom";

function Cart({ cart, removeFromCart }) {

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart-page">

      <h1>My Shopping Cart 🛒</h1>

      {cart.length === 0 ? (

        <h2>Your cart is empty!</h2>

      ) : (

        <>

          {cart.map((item, index) => (

            <div className="cart-item" key={index}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>

                <p>
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>
              </div>

            </div>

          ))}

          <div className="cart-total">

            <h2>
              Total: ₹{total.toLocaleString("en-IN")}
            </h2>

            <button
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;