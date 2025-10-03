import React from 'react';
import { HeartIcon } from 'lucide-react';
import { animated, useSpring } from 'react-spring';
import { useGesture } from 'react-use-gesture';
import { useProducts } from '../../contexts/ProductContext';
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  favorites: number;
  available: boolean;
};
type ProductCardProps = {
  product: Product;
  onSwipe: (direction: 'left' | 'right') => void;
};
const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSwipe
}) => {
  const {
    addToFavorites,
    removeFromFavorites,
    favoriteProducts
  } = useProducts();
  const isFavorited = favoriteProducts.some(p => p.id === product.id);
  const [{
    x,
    y,
    rot,
    scale
  }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    rot: 0,
    scale: 1
  }));
  const bind = useGesture({
    onDrag: ({
      down,
      movement: [mx],
      direction: [xDir],
      velocity
    }) => {
      const trigger = velocity > 0.2;
      const dir = xDir < 0 ? -1 : 1;
      if (!down && trigger) {
        if (dir === 1) {
          onSwipe('right');
        } else {
          onSwipe('left');
        }
      }
      api.start({
        x: down ? mx : 0,
        rot: mx / 10,
        scale: down ? 1.05 : 1,
        config: {
          friction: 50,
          tension: down ? 800 : 500
        }
      });
    }
  }, {
    drag: {
      rubberband: true
    }
  });
  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorited) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product.id);
    }
  };
  return <animated.div {...bind()} style={{
    x,
    y,
    rot,
    scale,
    touchAction: 'none'
  }} className="absolute w-full h-full cursor-grab active:cursor-grabbing">
      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl bg-white">
        <img src={product.imageUrl} alt={product.name} className="w-full h-3/5 object-cover" />
        <div className="p-5">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
            <span className="text-lg font-bold text-purple-600">
              ₹{product.price}
            </span>
          </div>
          <p className="mt-2 text-gray-600">{product.description}</p>
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center">
              <button onClick={toggleFavorite} className={`p-2 rounded-full ${isFavorited ? 'text-red-500' : 'text-gray-400'}`}>
                <HeartIcon fill={isFavorited ? 'currentColor' : 'none'} />
              </button>
              <span className="ml-1 text-sm text-gray-500">
                {product.favorites} likes
              </span>
            </div>
            <div className="flex space-x-2">
              <div className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm">
                Swipe left to skip
              </div>
              <div className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                Swipe right to order
              </div>
            </div>
          </div>
        </div>
      </div>
    </animated.div>;
};
export default ProductCard;