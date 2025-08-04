import { useNavigate } from 'react-router-dom';

export default function ProceedToCheckoutButton({ cart, closeCart }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!cart || cart.length === 0) {
      alert('Your cart is empty!');
      navigate('/');
    } else {
      if (closeCart) closeCart(); 
      navigate('/checkout');
    }
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-2 my-12 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      Proceed to Checkout
    </button>
  );
}
