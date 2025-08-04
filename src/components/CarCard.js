import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CarCard({
  car,
  onAddToCart,
  onClick,
  user,
  showLogin,
  showRegister,
}) {
  const navigate = useNavigate();

  return (
    <div
      className="rounded-xl overflow-hidden shadow-md hover:shadow-white/40 transition-shadow cursor-pointer"
      onClick={onClick}
      style={{ minWidth: '280px', backgroundColor:'#222' }}
    >
      <img
        src={`http://localhost:8000/storage/${car.image}`}
        alt={`${car.make} ${car.model}`}
        className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
      />
      <div className="p-4 text-white">
        <h3 className="text-lg font-semibold">
          {car.make} {car.model}
        </h3>
        <p className="text-gray-300 font-semibold mb-4">${car.price}</p>

        <button
         onClick={(e) => {
  e.stopPropagation();
  onAddToCart(car);
  console.log("Added to cart:", car);
}}
          className="mt-2 w-full bg-white text-black py-2 rounded-xl hover:bg-gray-200 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
