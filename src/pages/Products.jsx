import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ addToCart }) {
  return (
    <div className="products-page">

      <div className="products-heading">
        <h1>Explore Our Laptops</h1>
        <p>Choose the perfect laptop for your needs.</p>
      </div>

      <div className="products-container">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}

      </div>

    </div>
  );
}

export default Products;