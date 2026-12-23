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

const About = () => {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto' }}>
      <section className="card" style={{ padding: 'clamp(28px, 5vw, 56px)', marginBottom: '32px' }}>
        <span className="hero-eyebrow" style={{
          display: 'inline-flex', padding: '4px 12px', borderRadius: '999px',
          background: 'var(--accent-tint)', color: 'var(--accent)', fontSize: '13px', fontWeight: 600, marginBottom: '16px'
        }}>
          About OrbitKart
        </span>
        <h1 style={{ maxWidth: '18ch' }}>Shopping that stays simple.</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '60ch' }}>
          OrbitKart is an online store built around a straightforward experience: find what you need,
          add it to your cart, and check out securely in a few steps.
        </p>
      </section>

      <h2 style={{ marginBottom: '20px' }}>What you can expect</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {features.map((f) => (
          <div key={f.title} className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{f.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{f.text}</p>
          </div>
        ))}
      </div>

      <section className="card" style={{
        padding: '24px 28px', display: 'flex', flexWrap: 'wrap', gap: '16px',
        alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Ready to start?</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Questions about returns? Read our <Link to="/return" style={{ color: 'var(--accent)', fontWeight: 600 }}>return policy</Link>.</p>
        </div>
        <Link to="/shop" className="btn">Browse the shop</Link>
      </section>
    </div>
  );
};

export default About;
