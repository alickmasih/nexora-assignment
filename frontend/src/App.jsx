import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import api from './api';

const Navbar = ({ cartCount, onCartUpdate }) => {
  const location = useLocation();

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            ShopCart
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`text-gray-700 hover:text-blue-600 transition-colors duration-200 ${
                location.pathname === '/' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              {location.pathname === '/cart' && <span className="text-blue-600 font-semibold">Cart</span>}
              {location.pathname !== '/cart' && 'Cart'}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-6 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/checkout"
              className={`text-gray-700 hover:text-blue-600 transition-colors duration-200 ${
                location.pathname === '/checkout' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

const AppContent = () => {
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    try {
      const response = await api.getCart();
      const count = response.data.items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  };

  const handleCartUpdate = () => {
    fetchCartCount();
  };

  // Initial cart count fetch
  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <Navbar cartCount={cartCount} onCartUpdate={handleCartUpdate} />
        
        <Routes>
          <Route path="/" element={<Home onCartUpdate={handleCartUpdate} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>
    </div>
  );
};

function App() {
  return <AppContent />;
}

export default App;

