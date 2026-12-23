import React from 'react';
import { Link } from 'react-router-dom';

const linkStyle = { color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 500 };

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '40px 24px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1192px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: 'var(--text)', marginBottom: '4px' }}>OrbitKart</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Everyday products, secure checkout.</p>
        </div>

        <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
          <Link to="/about" style={linkStyle}>About us</Link>
          <Link to="/return" style={linkStyle}>Return policy</Link>
          <Link to="/disclaimer" style={linkStyle}>Disclaimer</Link>
        </nav>

        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
          &copy; {new Date().getFullYear()} OrbitKart. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
