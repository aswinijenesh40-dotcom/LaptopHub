import { useNavigate } from "react-router-dom";

function OrderSuccess() {

  const navigate = useNavigate();

  return (
    <div className="success-page">

      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with LaptopHub.
        </p>

        <p>
          Your order has been confirmed successfully.
        </p>

        <h3>Happy Shopping! 💻</h3>

        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>

      </div>

    </div>
  );
}

export default OrderSuccess;