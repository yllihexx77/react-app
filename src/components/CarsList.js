import React, { useState } from 'react';
import CarCard from './CarCard';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function CarsList({ cars, onAddToCart, user }) {
  const [selectedCar, setSelectedCar] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map(car => (
          <motion.div
            key={car.id}
            whileHover={{ scale: 1.03, boxShadow: '0 10px 15px rgba(0,0,0,0.2)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="rounded-xl bg-[#222] cursor-pointer"
          >
            <CarCard
              car={car}
              onAddToCart={onAddToCart}
              onClick={() => setSelectedCar(car)}
              user={user}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCar && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            onClick={() => setSelectedCar(null)} 
          >
            <motion.div
              className="bg-white rounded-lg shadow-lg max-w-md w-full relative p-6"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={e => e.stopPropagation()} 
            >
              <button
                onClick={() => setSelectedCar(null)}
                className="absolute top-4 right-4 p-1 rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-200 transition"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <img
                src={`http://localhost:8000/storage/${selectedCar.image}`}
                alt={`${selectedCar.make} ${selectedCar.model}`}
                className="w-full h-72 object-cover rounded mb-6"
              />

              <h2 className="text-2xl font-extrabold mb-2 text-gray-900">
                {selectedCar.make} {selectedCar.model}
              </h2>
              <p className="text-lg font-semibold mb-4 text-indigo-600">
                Price: ${selectedCar.price.toLocaleString()}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
