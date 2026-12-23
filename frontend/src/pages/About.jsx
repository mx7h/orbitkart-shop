import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Curated catalogue',
    text: 'Browse products across categories, search by name, and see clear prices and live stock on every item.',
  },
  {
    title: 'Secure checkout',
    text: 'Payments are processed through Razorpay, and every payment is verified on our server before an order is placed.',
  },
  {
    title: 'Order tracking',
    text: 'Your profile keeps a history of your orders, with each status updated as it moves from pending to shipped to delivered.',
  },
];

const cardStyle = {
  background: '#18181b',
  borderRadius: '16px',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
};

const About = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ ...cardStyle, padding: '40px', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '15px', color: '#fff' }}>About OrbitKart</h2>
        <p style={{ color: '#a1a1aa', fontSize: '1.2rem', lineHeight: '1.8' }}>
          OrbitKart is an online store built around a straightforward experience: find what you need,
          add it to your cart, and check out securely in a few steps.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        {features.map((f) => (
          <div key={f.title} style={{ ...cardStyle, padding: '25px' }}>
            <h4 style={{ color: '#f97316', marginBottom: '10px' }}>{f.title}</h4>
            <p style={{ color: '#a1a1aa', lineHeight: '1.7' }}>{f.text}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <Link to="/shop" className="btn">Browse the shop</Link>
      </div>
    </div>
  );
};

export default About;
