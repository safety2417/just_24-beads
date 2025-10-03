import React, { useEffect, useState, createContext, useContext } from 'react';
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  favorites: number;
  available: boolean;
};
type CartItem = {
  product: Product;
  quantity: number;
};
type ProductContextType = {
  products: Product[];
  favoriteProducts: Product[];
  cart: CartItem[];
  addToFavorites: (productId: string) => void;
  removeFromFavorites: (productId: string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartItemQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  markProductAsOrdered: (productId: string) => void;
};
const ProductContext = createContext<ProductContextType | undefined>(undefined);
// Sample product data
const initialProducts: Product[] = [{
  id: '1',
  name: 'Rainbow Delight',
  description: 'A colorful bracelet with rainbow beads',
  price: 299,
  imageUrl: 'https://images.unsplash.com/photo-1612900631807-553d9fc7d71d',
  favorites: 24,
  available: true
}, {
  id: '2',
  name: 'Ocean Blue',
  description: 'Blue beads inspired by the ocean',
  price: 349,
  imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88552',
  favorites: 18,
  available: true
}, {
  id: '3',
  name: 'Summer Vibes',
  description: 'Bright yellow and orange beads',
  price: 399,
  imageUrl: 'https://images.unsplash.com/photo-1626784215021-2e39ccf971ad',
  favorites: 32,
  available: true
}, {
  id: '4',
  name: 'Midnight Dream',
  description: 'Dark blue and purple beads with silver accents',
  price: 449,
  imageUrl: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a',
  favorites: 15,
  available: true
}, {
  id: '5',
  name: 'Pink Paradise',
  description: 'Pink and rose gold beaded bracelet',
  price: 499,
  imageUrl: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071',
  favorites: 27,
  available: true
}];
export const ProductProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  useEffect(() => {
    // Load products from localStorage or use initial data
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
    }
    // Load favorites from localStorage
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      setFavoriteProducts(JSON.parse(storedFavorites));
    }
    // Load cart from localStorage
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);
  const addToFavorites = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product && !favoriteProducts.some(p => p.id === productId)) {
      // Update product favorites count
      const updatedProducts = products.map(p => p.id === productId ? {
        ...p,
        favorites: p.favorites + 1
      } : p);
      setProducts(updatedProducts);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      // Add to favorites
      const updatedFavorites = [...favoriteProducts, product];
      setFavoriteProducts(updatedFavorites);
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    }
  };
  const removeFromFavorites = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product && favoriteProducts.some(p => p.id === productId)) {
      // Update product favorites count
      const updatedProducts = products.map(p => p.id === productId ? {
        ...p,
        favorites: Math.max(0, p.favorites - 1)
      } : p);
      setProducts(updatedProducts);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      // Remove from favorites
      const updatedFavorites = favoriteProducts.filter(p => p.id !== productId);
      setFavoriteProducts(updatedFavorites);
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    }
  };
  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.product.id === product.id);
    if (existingItem) {
      // If item already in cart, increase quantity
      const updatedCart = cart.map(item => item.product.id === product.id ? {
        ...item,
        quantity: item.quantity + 1
      } : item);
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } else {
      // Add new item to cart
      const updatedCart = [...cart, {
        product,
        quantity: 1
      }];
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  };
  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter(item => item.product.id !== productId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };
  const updateCartItemQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updatedCart = cart.map(item => item.product.id === productId ? {
      ...item,
      quantity
    } : item);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };
  const markProductAsOrdered = (productId: string) => {
    const updatedProducts = products.map(p => p.id === productId ? {
      ...p,
      available: false
    } : p);
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    // Also remove from favorites if it was there
    if (favoriteProducts.some(p => p.id === productId)) {
      const updatedFavorites = favoriteProducts.filter(p => p.id !== productId);
      setFavoriteProducts(updatedFavorites);
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    }
  };
  return <ProductContext.Provider value={{
    products,
    favoriteProducts,
    cart,
    addToFavorites,
    removeFromFavorites,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    markProductAsOrdered
  }}>
      {children}
    </ProductContext.Provider>;
};
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};