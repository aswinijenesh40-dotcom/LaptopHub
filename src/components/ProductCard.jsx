function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>{product.brand}</p>

      <h3>₹{product.price.toLocaleString("en-IN")}</h3>

      <p>{product.description}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;