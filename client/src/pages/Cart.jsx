import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMinus, FiPlus, FiTrash2, FiArrowLeft, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [checkoutStatus, setCheckoutStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '' });

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const orderProducts = items.map(item => ({
        productId: item._id,
        quantity: item.quantity,
      }));
      await axios.post(`${API_URL}/orders`, {
        products: orderProducts,
        customerName: customerInfo.name || 'Guest',
        customerEmail: customerInfo.email || '',
      });
      clearCart();
      setCheckoutStatus('success');
    } catch (error) {
      setCheckoutStatus('error');
      setTimeout(() => setCheckoutStatus(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-[70px] min-h-screen bg-cream">
        <div className="container-main py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link
              to="/"
              className="p-2 rounded-lg hover:bg-white transition-colors text-earth-600"
            >
              <FiArrowLeft size={24} />
            </Link>
            <h1 className="heading-primary text-2xl md:text-3xl">Shopping Cart</h1>
          </div>

          {checkoutStatus === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <span className="text-6xl block mb-4">🎉</span>
              <h2 className="text-2xl font-bold text-primary-700 mb-2">Order Placed!</h2>
              <p className="text-earth-400 mb-6">Thank you for your order. We'll process it right away.</p>
              <Link to="/" className="btn-primary">Continue Shopping</Link>
            </motion.div>
          ) : items.length === 0 ? (
            <div className="text-center py-20">
              <FiShoppingBag className="mx-auto text-earth-200 mb-4" size={64} />
              <h2 className="text-xl font-bold text-earth-600 mb-2">Your cart is empty</h2>
              <p className="text-earth-400 mb-6">Looks like you haven't added anything yet.</p>
              <Link to="/" className="btn-primary">Browse Products</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl p-4 md:p-6 shadow-sm flex flex-col sm:flex-row gap-4 items-center"
                  >
                    {/* Product image */}
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-50 to-earth-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <span className="text-3xl">🌿</span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-bold text-earth-800">{item.name}</h3>
                      <p className="text-primary-600 font-semibold">₹{item.price}</p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 transition-colors"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="font-bold text-earth-800 w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>

                    {/* Subtotal + Remove */}
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-earth-800 w-20 text-right">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl p-6 shadow-sm sticky top-[90px]">
                  <h3 className="text-lg font-bold text-earth-800 mb-4">Order Summary</h3>

                  <div className="space-y-3 mb-4">
                    <input
                      type="text"
                      placeholder="Your Name (optional)"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      className="input-field text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Your Email (optional)"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>

                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex justify-between text-earth-500">
                      <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                      <span>₹{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-earth-500">
                      <span>Shipping</span>
                      <span className="text-primary-600 font-semibold">Free</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between text-lg font-bold text-earth-800">
                      <span>Total</span>
                      <span>₹{totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Proceed to Checkout'
                    )}
                  </button>

                  {checkoutStatus === 'error' && (
                    <p className="mt-3 text-center text-red-500 text-sm font-semibold">
                      ❌ Checkout failed. Please try again.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Cart;
