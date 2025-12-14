import React, { useState, useEffect } from 'react';
import { getProducts } from '../utils/localStorage';
import '../styles/Products.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const categories = ['All', 'Filtration', 'Pumps', 'Air Blowers', 'Pool Cleaning Equipment', 'Robotic Pool Cleaners'];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="products-page">
      <div className="products-hero">
        <h1>Our Products</h1>
        <p>Explore our comprehensive range of pool equipment and solutions</p>
      </div>

      <div className="products-container">
        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={filter === cat ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-content">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
