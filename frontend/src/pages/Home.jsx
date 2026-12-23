import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        setProducts(Array.isArray(data) ? data.slice(0, 4) : []); // Featured products
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <section className="hero-banner">
        <span className="hero-eyebrow">New season picks</span>
        <h1>Everything you need, in one orbit.</h1>
        <p>Thoughtfully chosen products at fair prices, delivered with secure checkout.</p>
        <div className="hero-actions">
          <Link to="/shop" className="btn">Shop all products</Link>
          <Link to="/about" className="btn btn-secondary">About OrbitKart</Link>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2>Featured products</h2>
          <p>Hand-picked from this week's catalogue.</p>
        </div>
        <Link to="/shop" className="section-link">View all →</Link>
      </div>

      {loading ? (
        <div className="state" role="status">
          <div className="spinner" aria-hidden="true"></div>
          <span>Loading products…</span>
        </div>
      ) : error ? (
        <div className="state" role="alert">
          <p className="state-title">We couldn't load products</p>
          <p>Check your connection and try again.</p>
          <button className="btn btn-secondary" onClick={() => window.location.reload()}>Try again</button>
        </div>
      ) : products.length === 0 ? (
        <div className="state">
          <p className="state-title">No products yet</p>
          <p>New arrivals will show up here soon.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
