import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from '../contexts/AuthContext';
const LoginPage: React.FC = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const {
    isAuthenticated
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);
  return <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white mb-2">
            just24beads
          </h1>
          <p className="text-white text-opacity-80">
            Colorful bracelets for every style
          </p>
        </div>
        {isLoginView ? <LoginForm onSwitchToRegister={() => setIsLoginView(false)} /> : <RegisterForm onSwitchToLogin={() => setIsLoginView(true)} />}
      </div>
    </div>;
};
export default LoginPage;