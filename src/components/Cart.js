import React from 'react';
import ProceedToCheckoutButton from './ProceedToCheckoutButton';


export default function Cart({ cart, onRemove, show, setShow }) {
  if (!show) return null; 

  const totalPrice = cart.reduce((sum, car) => sum + Number(car.price), 0);

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={() => setShow(false)}
      />

      {/* Cart Drawer */}
      <div className="fixed top-0 right-0 w-[400px] h-full bg-white z-50 shadow-2xl p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Your Cart</h2>
          <button
            onClick={() => {
  setShow(false);
  console.log("Cart content:", cart);
}}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <ul>
              {cart.map(car => (
                <li key={car.id} className="flex items-center mb-4">
                  <img
                    src={`http://localhost:8000/storage/${car.image}`}
                    alt={`${car.make} ${car.model}`}
                    className="w-20 h-14 object-cover rounded mr-4"
                  />
                  <div className="flex-grow">
                    <p>{car.make} {car.model}</p>
                    <p className="text-indigo-600 font-bold">${car.price}</p>
                  </div>
                  <button
                    onClick={() => onRemove(car.id)}
                    className="text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 font-semibold text-right">
              Total: ${totalPrice.toFixed(2)}
            </div>
<ProceedToCheckoutButton cart={cart} closeCart={() => setShow(false)} />

          </>
        )}
      </div>
    </>
  );
}
