import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    navigate("/order-success");
  };

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <div className="checkout-container">

        <div className="checkout-form">

          <h2>Customer Details</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              required
            />

            <textarea
              name="address"
              placeholder="Delivery Address"
              value={form.address}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Place Order
            </button>

          </form>

        </div>

        <div className="order-summary">

          <h2>Order Summary</h2>

          {cart.map((item, index) => (

            <div className="summary-item" key={index}>
              <span>{item.name}</span>
              <span>
                ₹{item.price.toLocaleString("en-IN")}
              </span>
            </div>

          ))}

          <hr />

          <h3>
            Total: ₹{total.toLocaleString("en-IN")}
          </h3>

        </div>

      </div>

    </div>
  );
}

export default Checkout;