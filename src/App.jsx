import React, { createContext, useContext, useState } from "react";

// Create Context
const CartContext = createContext();

// Products Page
function Products() {
  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "laptop.jpg",
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      image: "mobile.jpg",
    },
  ];

  return (
    <div>
      <h2>Products Page</h2>
      {products.map((item) => (
        <div key={item.id}>
          <img src={item.image} alt={item.name} width="150" />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

// Cart Page
function Cart() {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <h2>Cart Page</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id}>
            <img src={item.image} alt={item.name} width="150" />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

// App Component
function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      <h1>Day-39 Miniproject-3 Cart Management using Context API</h1>

      <Products />
      <hr />
      <Cart />
    </CartContext.Provider>
  );
}

export default App;