import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FavoritesList from '../components/favorites/FavoritesList';
import { useAuth } from '../contexts/AuthContext';
const FavoritesPage: React.FC = () => {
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
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-700">
            Your Favorite Bracelets
          </h1>
          <p className="text-gray-600 mt-2">
            Browse and order your saved designs
          </p>
        </div>
        <FavoritesList />
      </div>
    </div>;
};
export default FavoritesPage;