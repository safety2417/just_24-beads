import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartIcon, ShoppingCartIcon, LogOutIcon, HomeIcon } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useProducts } from '../../contexts/ProductContext';
const Navbar: React.FC = () => {
  const {
    user,
    logout
  } = useAuth();
  const {
    cart
  } = useProducts();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return <nav className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <span className="font-bold text-2xl tracking-tight">just24beads</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center space-x-1 hover:text-pink-200 transition-colors">
            <HomeIcon size={20} />
            <span>Home</span>
          </Link>
          <Link to="/favorites" className="flex items-center space-x-1 hover:text-pink-200 transition-colors">
            <HeartIcon size={20} />
            <span>Favorites</span>
          </Link>
          <Link to="/checkout" className="flex items-center space-x-1 hover:text-pink-200 transition-colors">
            <div className="relative">
              <ShoppingCartIcon size={20} />
              {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs text-black font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>}
            </div>
            <span>Cart</span>
          </Link>
          <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-pink-200 transition-colors">
            <LogOutIcon size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>;
};
export default Navbar;