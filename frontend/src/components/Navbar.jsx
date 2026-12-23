import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" aria-label="Main">
      <div className="navbar-brand">
        <Link to="/">
          <img src="/OrbitKartLogo.png" alt="" className="navbar-logo" />
          OrbitKart
        </Link>
      </div>
      <ul className="navbar-links">
        <li><NavLink to="/shop">Shop</NavLink></li>
        <li>
          <NavLink to="/cart" aria-label={`Cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}>
            Cart <span className={`nav-count${cartCount === 0 ? ' is-empty' : ''}`}>{cartCount}</span>
          </NavLink>
        </li>
        {user ? (
          <>
            <li><NavLink to="/profile">Hi, {user.name}</NavLink></li>
            {user.role === 'admin' && <li><NavLink to="/admin">Admin</NavLink></li>}
            <li><button onClick={handleLogout} className="btn-logout">Log out</button></li>
          </>
        ) : (
          <li><NavLink to="/login">Log in</NavLink></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
