import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Truck, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Confirmation
  const [address, setAddress] = useState({
    fullName: '',
    email: user?.email || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });
  const [payment, setPayment] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'card'|'mtn'|'airtel'>('card');
  const [mmPhone, setMmPhone] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-xl text-gray-600 mb-8">Please log in to proceed with checkout</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
          <p className="text-xl text-gray-600 mb-8">Add items before checking out</p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      setOrderPlaced(true);
      setStep(3);
      return;
    }

    // Simulate mobile money flow: ask for phone, then "send" an approval message
    if (!mmPhone || mmPhone.length < 7) {
      alert('Please enter a valid phone number for mobile money payment');
      return;
    }

    setSendingOtp(true);
    // Simulate sending SMS/USSD for payment approval
    setTimeout(() => {
      setSendingOtp(false);
      // show a toast-like confirmation via alert for now and mark order placed
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Payment request sent. Waiting for user confirmation...', type: 'info' } }));
      // Simulate approval delay
      setTimeout(() => {
        setOrderPlaced(true);
        setStep(3);
      }, 2000);
    }, 1600);
  };

  const handleNewOrder = () => {
    clearCart();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 mb-6 font-semibold"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </button>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your order</p>
        </div>

        {orderPlaced ? (
          // Confirmation Screen
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Thank you for your order. We'll start preparing your items right away.
              </p>
              <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                <p className="text-sm text-gray-600 mb-2">Order Number</p>
                <p className="text-2xl font-bold text-gray-900 mb-6">
                  #{Math.random().toString(36).substring(7).toUpperCase()}
                </p>
                <p className="text-sm text-gray-600 mb-2">Delivery to</p>
                <p className="text-lg font-semibold text-gray-900">
                  {address.street}, {address.city}, {address.state} {address.zipCode}
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                <p className="text-blue-900">
                  📧 A confirmation email has been sent to <strong>{address.email}</strong>
                </p>
              </div>
              <button
                onClick={handleNewOrder}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
                {/* Steps Indicator */}
                <div className="flex items-center justify-between mb-12">
                  {[1, 2].map((s) => (
                    <div key={s} className="flex items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          step >= s
                            ? 'bg-gradient-to-r from-red-500 to-red-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {s}
                      </div>
                      {s < 2 && (
                        <div
                          className={`flex-1 h-1 mx-4 ${
                            step > s ? 'bg-red-600' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Step 1: Delivery Address */}
                {step === 1 && (
                  <form onSubmit={handleAddressSubmit}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                      <MapPin size={24} className="text-red-600" />
                      <span>Delivery Address</span>
                    </h2>

                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        value={address.fullName}
                        onChange={(e) =>
                          setAddress({ ...address, fullName: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      />

                      <input
                        type="email"
                        placeholder="Email"
                        required
                        value={address.email}
                        onChange={(e) =>
                          setAddress({ ...address, email: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      />

                      <input
                        type="tel"
                        placeholder="Phone Number"
                        required
                        value={address.phone}
                        onChange={(e) =>
                          setAddress({ ...address, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      />

                      <input
                        type="text"
                        placeholder="Street Address"
                        required
                        value={address.street}
                        onChange={(e) =>
                          setAddress({ ...address, street: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="City"
                          required
                          value={address.city}
                          onChange={(e) =>
                            setAddress({ ...address, city: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                        />
                        <input
                          type="text"
                          placeholder="State"
                          required
                          value={address.state}
                          onChange={(e) =>
                            setAddress({ ...address, state: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="ZIP Code"
                          required
                          value={address.zipCode}
                          onChange={(e) =>
                            setAddress({ ...address, zipCode: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                        />
                        <input
                          type="text"
                          placeholder="Country"
                          required
                          value={address.country}
                          onChange={(e) =>
                            setAddress({ ...address, country: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-8 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                    >
                      Continue to Payment
                    </button>
                  </form>
                )}

                {/* Step 2: Payment */}
                {step === 2 && (
                  <form onSubmit={handlePaymentSubmit}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                      <CreditCard size={24} className="text-red-600" />
                      <span>Payment Information</span>
                    </h2>

                    <div className="space-y-4">
                      <div className="flex gap-3 items-center">
                        <label className={`px-4 py-2 rounded-lg cursor-pointer border ${paymentMethod==='card' ? 'bg-red-600 text-white border-red-600' : 'bg-white'}`}>
                          <input type="radio" name="pm" className="sr-only" checked={paymentMethod==='card'} onChange={() => setPaymentMethod('card')} />
                          Card
                        </label>
                        <label className={`px-4 py-2 rounded-lg cursor-pointer border ${paymentMethod==='mtn' ? 'bg-yellow-500 text-white border-yellow-500' : 'bg-white'}`}>
                          <input type="radio" name="pm" className="sr-only" checked={paymentMethod==='mtn'} onChange={() => setPaymentMethod('mtn')} />
                          MTN Mobile Money
                        </label>
                        <label className={`px-4 py-2 rounded-lg cursor-pointer border ${paymentMethod==='airtel' ? 'bg-green-600 text-white border-green-600' : 'bg-white'}`}>
                          <input type="radio" name="pm" className="sr-only" checked={paymentMethod==='airtel'} onChange={() => setPaymentMethod('airtel')} />
                          Airtel Money
                        </label>
                      </div>

                      {paymentMethod === 'card' && (
                        <>
                          <input
                            type="text"
                            placeholder="Cardholder Name"
                            required
                            value={payment.cardName}
                            onChange={(e) =>
                              setPayment({ ...payment, cardName: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                          />

                          <input
                            type="text"
                            placeholder="Card Number"
                            required
                            maxLength={19}
                            value={payment.cardNumber}
                            onChange={(e) => {
                              const value = e.target.value
                                .replace(/\s/g, '')
                                .replace(/(.{4})/g, '$1 ');
                              setPayment({ ...payment, cardNumber: value });
                            }}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                          />

                          <div className="grid grid-cols-2 gap-4">
                            <input
                              type="text"
                              placeholder="MM/YY"
                              required
                              maxLength={5}
                              value={payment.expiryDate}
                              onChange={(e) => {
                                const value = e.target.value
                                  .replace(/\D/g, '')
                                  .replace(/(\d{2})(\d)/, '$1/$2');
                                setPayment({
                                  ...payment,
                                  expiryDate: value
                                });
                              }}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                            />
                            <input
                              type="text"
                              placeholder="CVV"
                              required
                              maxLength={3}
                              value={payment.cvv}
                              onChange={(e) =>
                                setPayment({
                                  ...payment,
                                  cvv: e.target.value.replace(/\D/g, '')
                                })
                              }
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                            />
                          </div>
                        </>
                      )}

                      {(paymentMethod === 'mtn' || paymentMethod === 'airtel') && (
                        <div className="space-y-3">
                          <p className="text-sm text-gray-600">Enter the mobile number to receive payment request</p>
                          <input
                            type="tel"
                            placeholder="e.g. +256771234567"
                            value={mmPhone}
                            onChange={(e) => setMmPhone(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                          />
                          <p className="text-xs text-gray-500">We will send a payment approval message to this number (simulation). You will need to confirm the payment on your phone.</p>
                        </div>
                      )}
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6 mb-6">
                      <p className="text-blue-900 text-sm">
                        🔒 Your payment information is secure and encrypted
                      </p>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 border-2 border-red-600 text-red-600 py-3 rounded-full font-semibold hover:bg-red-50 transition-all"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={sendingOtp}
                        className={`flex-1 ${sendingOtp ? 'bg-gray-300 text-gray-700 cursor-wait' : 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg'} py-3 rounded-full font-semibold transition-all`}
                      >
                        {sendingOtp ? 'Sending payment request...' : 'Place Order'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-20">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-red-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-semibold">$2.99</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-semibold">
                      ${(getTotalPrice() * 0.1).toFixed(2)}
                    </span>
                  </div>

                  <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-3xl font-bold text-red-600">
                      ${(getTotalPrice() + 2.99 + getTotalPrice() * 0.1).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
                  <Truck className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-green-900">Free Delivery</p>
                    <p className="text-sm text-green-800">On orders over $25</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
