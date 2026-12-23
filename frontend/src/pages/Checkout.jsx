import React, { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';
import '../styles/cart.css';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '', street: '', city: '', postalCode: '', country: ''
  });

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handlePayment = async () => {
    try {
      const orderRes = await fetch('/api/payment/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPrice })
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        // Razorpay unconfigured exception handler
        const fallback = window.confirm("Razorpay keys unconfigured on backend. Use Student Bypass Mode to place test order?");
        if (fallback) {
          return bypassPayment();
        } else {
          return alert("Payment failed to initialize");
        }
      }

      const options = {
        key: orderData.key, // Public key ID from backend/.env (RAZORPAY_KEY_ID)
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'OrbitKart',
        description: 'Test Transaction',
        order_id: orderData.id,
        handler: async function (response) {
          const verifyRes = await fetch('/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response)
          });
          if (verifyRes.ok) {
            const saveOrderRes = await fetch('/api/orders', {
              method: 'POST',
              headers: { 
                'Content-Type': 'application/json',
                Authorization: `Bearer ${user.token}`
              },
              body: JSON.stringify({
                items: cartItems,
                totalAmount: totalPrice,
                address,
                paymentId: response.razorpay_payment_id
              })
            });

            if (saveOrderRes.ok) {
              dispatch(clearCart());
              navigate('/ordersuccess');
            } else {
              alert('Order saving failed');
            }
          } else {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: address.fullName,
          email: user?.email,
          contact: '9999999999'
        },
        theme: {
          color: '#2F45D6'
        }
      };
      
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error(error);
    }
  };

  const bypassPayment = async () => {
    const saveOrderRes = await fetch('/api/orders', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`
      },
      body: JSON.stringify({
        items: cartItems,
        totalAmount: totalPrice,
        address,
        paymentId: 'bypass_txn_' + Date.now()
      })
    });
    if (saveOrderRes.ok) {
      dispatch(clearCart());
      navigate('/ordersuccess');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      navigate('/login');
      return;
    }
    handlePayment();
  };

  return (
    <div className="checkout-container">
      <div className="page-header">
        <h2>Checkout</h2>
        <p className="page-subtitle">Where should we deliver your order?</p>
      </div>
      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="shipping-form">
          <h3>Shipping address</h3>
          <div>
            <label htmlFor="ship-name" className="field-label">Full name</label>
            <input id="ship-name" type="text" autoComplete="name" required value={address.fullName} onChange={(e) => setAddress({...address, fullName: e.target.value})} />
          </div>
          <div>
            <label htmlFor="ship-street" className="field-label">Street address</label>
            <input id="ship-street" type="text" autoComplete="street-address" required value={address.street} onChange={(e) => setAddress({...address, street: e.target.value})} />
          </div>
          <div className="form-row">
            <div>
              <label htmlFor="ship-city" className="field-label">City</label>
              <input id="ship-city" type="text" autoComplete="address-level2" required value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} />
            </div>
            <div>
              <label htmlFor="ship-postal" className="field-label">Postal code</label>
              <input id="ship-postal" type="text" autoComplete="postal-code" required value={address.postalCode} onChange={(e) => setAddress({...address, postalCode: e.target.value})} />
            </div>
          </div>
          <div>
            <label htmlFor="ship-country" className="field-label">Country</label>
            <input id="ship-country" type="text" autoComplete="country-name" required value={address.country} onChange={(e) => setAddress({...address, country: e.target.value})} />
          </div>
          <div className="checkout-summary">
            <h4><span>Total to pay</span><span>₹{totalPrice.toFixed(2)}</span></h4>
            <button type="submit" className="btn">Pay ₹{totalPrice.toFixed(2)}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
