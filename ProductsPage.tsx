import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SwipeableProducts from '../components/product/SwipeableProducts';
import { useAuth } from '../contexts/AuthContext';
const ProductsPage: React.FC = () => {
  const {
    isAuthenticated
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);
  return <div className="flex-1 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-700">
            Find Your Perfect Bracelet
          </h1>
          <p className="text-gray-600 mt-2">
            Swipe right to order, left to skip
          </p>
        </div>
        <SwipeableProducts />
      </div>
    </div>;
};
export default ProductsPage;