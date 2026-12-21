import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <section className="hero">

        <div className="hero-content">

          <h1>
            Find Your Perfect <span>Laptop</span>
          </h1>

          <p>
            Discover the latest laptops from top brands.
            Quality, performance and technology at your fingertips.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now →
          </Link>

        </div>

        <div className="hero-image">
          💻
        </div>

      </section>

      <section className="brands">

        <h2>Explore Top Laptop Brands</h2>

        <div className="brand-list">
          <div>HP</div>
          <div>DELL</div>
          <div>LENOVO</div>
          <div>ASUS</div>
          <div>ACER</div>
          <div>APPLE</div>
        </div>

      </section>

      <section className="features">

        <h2>Why Choose LaptopHub?</h2>

        <div className="feature-list">

          <div className="feature-card">
            <h3>🚚 Free Delivery</h3>
            <p>Free delivery on selected laptops.</p>
          </div>

          <div className="feature-card">
            <h3>🛡️ Quality Products</h3>
            <p>Explore laptops from trusted brands.</p>
          </div>

          <div className="feature-card">
            <h3>🎧 Customer Support</h3>
            <p>We are here to help you.</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;
