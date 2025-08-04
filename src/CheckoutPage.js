import React, { useState, useEffect } from 'react';
import axios from './axios';

export default function CheckoutPage({ cart = [], user, onSuccess }) {
  
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestAddress, setGuestAddress] = useState('');
  const [guestCity, setGuestCity] = useState('');
  const [guestZip, setGuestZip] = useState('');
  const [guestCountry, setGuestCountry] = useState('');


  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');


  const [paymentMethod, setPaymentMethod] = useState('card');

  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (user) {
      setGuestName(user.name || '');
      setGuestEmail(user.email || '');
      // You can also prefill address fields here if you store them for the user
    }
  }, [user]);

  const handlePayment = async () => {
    
    // Validate required fields:
    if (
      !user &&
      (!guestName.trim() || !guestEmail.trim())
    ) {
      alert('Please fill in your full name and email.');
      return;
    }

    // Address always required, for guest or logged-in user
    if (
      !guestAddress.trim() ||
      !guestCity.trim() ||
      !guestZip.trim() ||
      !guestCountry.trim()
    ) {
      alert('Please fill in your full address.');
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    if (paymentMethod === 'card') {
      if (!cardNumber.trim() || !cardExpiry.trim() || !cardCVV.trim()) {
        alert('Please fill in all card details.');
        return;
      }
      
    }

    setIsProcessing(true);

    try {
      const items = cart.map(car => ({
        car_id: car.id,
        quantity: car.quantity || 1,
      }));

      const payload = {
        items,
        payment: {
          method: paymentMethod,
          ...(paymentMethod === 'card' && {
            cardNumber,
            cardExpiry,
            cardCVV,
          }),
        },
        // user_id if logged in else guest info
        ...(user
          ? { user_id: user.id }
          : {
              guest_name: guestName,
              guest_email: guestEmail,
            }),
        // Address info always sent
        guest_address: guestAddress,
        guest_city: guestCity,
        guest_zip: guestZip,
        guest_country: guestCountry,
      };
console.log('Auth header:', axios.defaults.headers.common['Authorization']);

     await axios.post('http://localhost:8000/api/checkout', payload)
  .then((res) => {
    // success
  })
  .catch((error) => {
    console.error('Checkout failed:', error.response?.data || error.message);
  });


      alert('Payment successful! Order placed.');

      if (user) {
  localStorage.setItem(`cart_user_${user.id}`, JSON.stringify([]));
} else {
  localStorage.setItem('cart_guest', JSON.stringify([]));
}
if (typeof onSuccess === 'function') {
  onSuccess(); 
}
      if (typeof onSuccess === 'function') onSuccess();

      if (!user) {
        setGuestName('');
        setGuestEmail('');
      }
      setGuestAddress('');
      setGuestCity('');
      setGuestZip('');
      setGuestCountry('');
      setCardNumber('');
      setCardExpiry('');
      setCardCVV('');
    } catch (error) {
  console.error('Checkout failed:', error.response?.data || error.message);

  if (error.response?.data?.errors) {
    alert('Validation errors:\n' + JSON.stringify(error.response.data.errors, null, 2));
  } else {
    alert('Failed to place order: ' + (error.response?.data?.message || error.message));
  }
}
 finally {
      setIsProcessing(false);
    }
  };

  const total = cart.reduce((sum, car) => sum + (Number(car.price || 0) * (car.quantity || 1)), 0);

  return (
    <div className="max-w-lg mx-auto p-6 shadow-lg border rounded mt-20 bg-white">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>

      {!user && (
        <>
          <div className="mb-4">
            <label className="block font-semibold">Full Name</label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold">Email Address</label>
            <input
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
        </>
      )}

      {/* Address fields always shown, required for guest and logged-in users */}
      <div className="mb-4">
        <label className="block font-semibold">Address</label>
        <input
          type="text"
          value={guestAddress}
          onChange={(e) => setGuestAddress(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="mb-4 grid grid-cols-3 gap-3">
        <div>
          <label className="block font-semibold">City</label>
          <input
            type="text"
            value={guestCity}
            onChange={(e) => setGuestCity(e.target.value)}
            className="border p-2 w-full rounded"
            required
          />
        </div>
        <div>
          <label className="block font-semibold">ZIP / Postal Code</label>
          <input
            type="text"
            value={guestZip}
            onChange={(e) => setGuestZip(e.target.value)}
            className="border p-2 w-full rounded"
            required
          />
        </div>
        <div>
          <label className="block font-semibold">Country</label>
          <input
            type="text"
            value={guestCountry}
            onChange={(e) => setGuestCountry(e.target.value)}
            className="border p-2 w-full rounded"
            required
          />
        </div>
      </div>

      {/* Payment method selector */}
      <div className="mb-4">
        <label className="block font-semibold mb-2">Payment Method</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="border p-2 w-full rounded"
        >
          <option value="card">Debit / Credit Card</option>
          <option value="cash">Cash on Delivery</option>
        </select>
      </div>

      {/* Show card details only if card payment is selected */}
      {paymentMethod === 'card' && (
        <>
          <div className="mb-4">
            <label className="block font-semibold">Card Number</label>
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="1234 5678 9012 3456"
              className="border p-2 w-full rounded"
              required
            />
          </div>

          <div className="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold">Expiry Date (MM/YY)</label>
              <input
                type="text"
                value={cardExpiry}
                onChange={(e) => setCardExpiry(e.target.value)}
                placeholder="MM/YY"
                className="border p-2 w-full rounded"
                required
              />
            </div>
            <div>
              <label className="block font-semibold">CVV</label>
              <input
                type="password"
                value={cardCVV}
                onChange={(e) => setCardCVV(e.target.value)}
                placeholder="123"
                className="border p-2 w-full rounded"
                required
              />
            </div>
          </div>
        </>
      )}

      <div className="mb-6 font-semibold">Total to Pay: €{total.toFixed(2)}</div>

      <button
        onClick={handlePayment}
        disabled={isProcessing}
        className={`w-full px-6 py-2 rounded transition ${
          isProcessing
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {isProcessing ? 'Processing...' : 'Pay and Place Order'}
      </button>
    </div>
  );
}
