import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, addToCart } from '../redux/cartSlice';
import '../styles/cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQty = (item, qty) => {
    if (qty > 0) {
      dispatch(addToCart({ ...item, qty }));
    }
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="cart-container">
      <div className="page-header">
        <h2>Shopping cart</h2>
        {cartItems.length > 0 && <p className="page-subtitle">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>}
      </div>

      {cartItems.length === 0 ? (
        <div className="state card">
          <p className="state-title">Your cart is empty</p>
          <p>Browse the shop and add something you like.</p>
          <Link to="/shop" className="btn">Go shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.productId} className="cart-item">
                <img src={item.imageUrl} alt="" className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="cart-item-unit">₹{Number(item.price).toFixed(2)} each</p>
                  <div className="qty-controls" role="group" aria-label={`Quantity for ${item.name}`}>
                    <button onClick={() => handleUpdateQty(item, item.qty - 1)} disabled={item.qty <= 1} aria-label="Decrease quantity">−</button>
                    <span aria-live="polite">{item.qty}</span>
                    <button onClick={() => handleUpdateQty(item, item.qty + 1)} aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <div className="cart-item-side">
                  <span className="cart-line-total">₹{(item.price * item.qty).toFixed(2)}</span>
                  <button onClick={() => handleRemove(item.productId)} className="btn-remove">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary" aria-label="Order summary">
            <h3>Order summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>₹{totalPrice.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>Free</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{totalPrice.toFixed(2)}</span></div>
            <button onClick={() => navigate('/checkout')} className="btn btn-checkout">Proceed to checkout</button>
            <p className="summary-note">Secure payment via Razorpay</p>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
