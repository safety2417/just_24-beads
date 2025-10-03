import React from 'react';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import { useProducts } from '../../contexts/ProductContext';
const FavoritesList: React.FC = () => {
  const {
    favoriteProducts,
    removeFromFavorites,
    addToCart
  } = useProducts();
  if (favoriteProducts.length === 0) {
    return <div className="flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">
          No favorites yet!
        </h2>
        <p className="text-gray-600">
          Swipe right on products you like to add them to your favorites.
        </p>
      </div>;
  }
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {favoriteProducts.map(product => <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
          <div className="p-5">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-gray-800">
                {product.name}
              </h3>
              <span className="font-bold text-purple-600">
                ₹{product.price}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600">{product.description}</p>
            <div className="flex items-center mt-2 text-sm text-gray-500">
              <HeartIcon size={16} className="text-red-500 mr-1" />
              <span>{product.favorites} people like this</span>
            </div>
            <div className="flex justify-between items-center mt-4">
              <button onClick={() => removeFromFavorites(product.id)} className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm hover:bg-red-200 transition-colors">
                Remove
              </button>
              <button onClick={() => addToCart(product)} className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-sm hover:from-pink-600 hover:to-purple-700 transition-colors">
                <ShoppingCartIcon size={16} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>)}
    </div>;
};
export default FavoritesList;