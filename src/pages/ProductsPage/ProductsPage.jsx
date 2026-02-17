import React, { useState, useEffect } from "react";
import ProductList from "../../components/ProductList/ProductList";
import "./ProductsPage.css";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products${search ? `/search?q=${search}` : ""}`
      );
      const data = await response.json();
      setProducts(data.products || []);
      setLoading(false);
    };
    fetchProducts();
  }, [search]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading ? (
        <p>Loading...</p>
      ) : products.length > 0 ? (
        <ProductList products={products} />
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
};

export default ProductsPage;
