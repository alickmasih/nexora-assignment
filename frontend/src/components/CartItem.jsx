import { useState } from 'react';
import api from '../api';

const CartItem = ({ item, onUpdate }) => {
  const [loading, setLoading] = useState(false);

  const handleRemove = async () => {
    setLoading(true);
    try {
      await api.removeFromCart(item._id);
      onUpdate && onUpdate();
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    setLoading(true);
    try {
      await api.updateCartItem(item._id, newQuantity);
      onUpdate && onUpdate();
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!item.productId) return null;

  const subtotal = item.productId.price * item.quantity;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex items-center justify-between hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center space-x-4 flex-1">
        <div className="w-20 h-20 bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
          <img
            src={item.productId.image}
            alt={item.productId.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">
            {item.productId.name}
          </h3>
          <p className="text-gray-600">${item.productId.price.toFixed(2)} each</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={loading || item.quantity <= 1}
            className="bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            -
          </button>
          <span className="text-lg font-semibold w-12 text-center">
            {item.quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={loading}
            className="bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>

        <div className="text-right w-32">
          <p className="text-xl font-bold text-blue-600">
            ${subtotal.toFixed(2)}
          </p>
        </div>

        <button
          onClick={handleRemove}
          disabled={loading}
          className="text-red-600 hover:text-red-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;

