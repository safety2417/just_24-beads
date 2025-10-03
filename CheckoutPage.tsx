import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutForm from '../components/checkout/CheckoutForm';
import { useAuth } from '../contexts/AuthContext';
const CheckoutPage: React.FC = () => {
  const {
    isAuthenticated
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);
  return <div className="flex-1 p-6">
      <div className="max-w-6xl mx-auto">
        <CheckoutForm />
      </div>
    </div>;
};
export default CheckoutPage;