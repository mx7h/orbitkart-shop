import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="shop-container">
      <div className="section-header">
        <div>
          <h2>All products</h2>
          <p>Browse the full OrbitKart catalogue.</p>
        </div>
        <div className="search-wrap">
          <label htmlFor="product-search" className="visually-hidden">Search products</label>
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="product-search"
            type="search"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
          />
        </div>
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
      ) : filteredProducts.length === 0 ? (
        <div className="state">
          <p className="state-title">{search ? `No products match “${search}”` : 'No products yet'}</p>
          {search && <button className="btn btn-secondary" onClick={() => setSearch('')}>Clear search</button>}
        </div>
      ) : (
        <>
          <p className="result-count" aria-live="polite">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Shop;
