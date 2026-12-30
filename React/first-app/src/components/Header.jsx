
const Header = (props) => {
  return (
    <div className="container">
      <h1 className="heading">Product List</h1>

      <div className="product-list">
        {props.productdata.map((product, index) => (
          <div className="product-card" key={index}>
            <h2>{product.pname}</h2>

            <p>Price: ₹{product.price}</p>
            <p>Sold By: {product.soldby}</p>

            {product.inStock === false ? (
              <button className="out-stock-btn">
                Out of Stock
              </button>
            ) : (
              <button className="cart-btn">
                Add to Cart
              </button>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default Header;
