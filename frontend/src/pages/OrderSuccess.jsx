import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  return (
    <div className="card" style={{ maxWidth: '560px', margin: '32px auto', padding: '48px 32px', textAlign: 'center' }}>
      <div aria-hidden="true" style={{
        width: '64px', height: '64px', margin: '0 auto 20px', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--success-tint)', color: 'var(--success)'
      }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h2 style={{ marginBottom: '12px' }}>Payment successful</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '32px', maxWidth: '42ch', marginLeft: 'auto', marginRight: 'auto' }}>
        Thank you for your order. We've received your payment and will start preparing your shipment shortly.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/profile" className="btn btn-secondary">View my orders</Link>
        <Link to="/shop" className="btn">Continue shopping</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
