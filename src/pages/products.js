import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/productCard";

function Products({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "phones", "laptops", "headphones", "smartwatches", "accessories"];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="container">
      {/* Category Buttons */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              margin: "0 10px",
              padding: "10px 20px",
              backgroundColor: selectedCategory === cat ? "#00bcd4" : "#eee",
              color: selectedCategory === cat ? "#fff" : "#333",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Products;