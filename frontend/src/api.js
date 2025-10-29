import axios from 'axios';

const API_URL = '/api';

export const api = {
  // Products
  getProducts: () => axios.get(`${API_URL}/products`),
  
  // Cart
  getCart: () => axios.get(`${API_URL}/cart`),
  addToCart: (productId, qty) => axios.post(`${API_URL}/cart`, { productId, qty }),
  removeFromCart: (itemId) => axios.delete(`${API_URL}/cart/${itemId}`),
  updateCartItem: (itemId, quantity) => axios.put(`${API_URL}/cart/${itemId}`, { quantity }),
  
  // Checkout
  checkout: (data) => axios.post(`${API_URL}/cart/checkout`, data),
};

export default api;

