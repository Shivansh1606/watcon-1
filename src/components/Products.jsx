import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../utils/localStorage';
import '../styles/Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  return (
    <section className="products-section">
      <div className="products-container">
        <h2>Trusted leader in pool equipment and technology solutions</h2>
        
        <div className="products-grid">
          {products.slice(0, 3).map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-content">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        <Link to="/products" className="explore-btn">Explore Our Product</Link>
      </div>
    </section>
  );
};

export default Products;
