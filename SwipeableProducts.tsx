import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { useProducts } from '../../contexts/ProductContext';
import { useNavigate } from 'react-router-dom';
const SwipeableProducts: React.FC = () => {
  const {
    products,
    addToCart
  } = useProducts();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastDirection, setLastDirection] = useState<string | null>(null);
  // Filter only available products
  const availableProducts = products.filter(p => p.available);
  const handleSwipe = (direction: 'left' | 'right') => {
    setLastDirection(direction);
    if (direction === 'right') {
      // Add to cart when swiping right
      addToCart(availableProducts[currentIndex]);
    }
    // Move to next product
    setTimeout(() => {
      if (currentIndex < availableProducts.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        // No more products, show message and reset
        setCurrentIndex(-1);
      }
      setLastDirection(null);
    }, 300);
  };
  if (availableProducts.length === 0 || currentIndex === -1) {
    return <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">
          No more bracelets to show!
        </h2>
        <p className="text-gray-600 mb-6">
          Check back later for new designs or view your favorites.
        </p>
        <button onClick={() => navigate('/favorites')} className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium rounded-lg shadow-md hover:from-pink-600 hover:to-purple-700 transition-colors">
          View Favorites
        </button>
      </div>;
  }
  return <div className="relative w-full max-w-md h-[500px] mx-auto">
      {availableProducts.slice(currentIndex, currentIndex + 1).map(product => <ProductCard key={product.id} product={product} onSwipe={handleSwipe} />)}
      {lastDirection && <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-5xl font-bold">
          {lastDirection === 'right' ? <span className="text-green-500">LIKE!</span> : <span className="text-red-500">NOPE!</span>}
        </div>}
    </div>;
};
export default SwipeableProducts;