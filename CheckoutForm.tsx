import React, { useState, Component } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useProducts } from '../../contexts/ProductContext';
const CheckoutForm: React.FC = () => {
  const {
    user
  } = useAuth();
  const {
    cart,
    clearCart,
    markProductAsOrdered
  } = useProducts();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const totalAmount = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Format order details for WhatsApp
    const orderDetails = cart.map(item => `${item.product.name} x ${item.quantity} - ₹${item.product.price * item.quantity}`).join('\n');
    const message = `
*New Order from just24beads*
---------------------------
*Customer:* ${name}
*Phone:* ${phone}
*Address:* ${address}
*Payment Method:* ${paymentMethod === 'cash' ? 'Cash on Delivery' : 'Online Payment'}
*Order Details:*
${orderDetails}
*Total Amount:* ₹${totalAmount}
    `;
    // Mark all products in cart as ordered
    cart.forEach(item => {
      markProductAsOrdered(item.product.id);
    });
    // Clear the cart
    clearCart();
    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message);
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/919677280124?text=${encodedMessage}`, '_blank');
    // Redirect to products page
    setTimeout(() => {
      navigate('/');
      setIsSubmitting(false);
    }, 1000);
  };
  if (cart.length === 0) {
    return <div className="flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">
          Your cart is empty!
        </h2>
        <p className="text-gray-600 mb-6">
          Add some beautiful bracelets to your cart.
        </p>
        <button onClick={() => navigate('/')} className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium rounded-lg shadow-md hover:from-pink-600 hover:to-purple-700 transition-colors">
          Browse Products
        </button>
      </div>;
  }
  return <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">Checkout</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Your Order</h3>
          <div className="space-y-4 mb-6">
            {cart.map(item => <div key={item.product.id} className="flex items-center space-x-4">
                <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">
                    {item.product.name}
                  </h4>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Qty: {item.quantity}</span>
                    <span>₹{item.product.price * item.quantity}</span>
                  </div>
                </div>
              </div>)}
          </div>
          <div className="border-t border-gray-200 pt-4 mb-4">
            <div className="flex justify-between font-bold text-lg text-gray-800">
              <span>Total:</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-bold text-lg text-gray-800 mb-4">
            Delivery Information
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" required />
            </div>
            <div className="mb-4">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" required />
            </div>
            <div className="mb-6">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                Delivery Address
              </label>
              <textarea id="address" value={address} onChange={e => setAddress(e.target.value)} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" required />
            </div>
            <div className="mb-6">
              <p className="block text-sm font-medium text-gray-700 mb-2">
                Payment Method
              </p>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="text-purple-600 focus:ring-purple-500" />
                  <span>Cash on Delivery</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="radio" name="payment" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} className="text-purple-600 focus:ring-purple-500" />
                  <span>Online Payment</span>
                </label>
              </div>
            </div>
            <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-pink-600 hover:to-purple-700 transition-colors disabled:opacity-70">
              {isSubmitting ? 'Processing...' : 'Complete Order'}
            </button>
            <p className="mt-4 text-sm text-gray-600 text-center">
              Your order details will be sent to our WhatsApp for confirmation.
            </p>
          </form>
        </div>
      </div>
    </div>;
};
export default CheckoutForm;