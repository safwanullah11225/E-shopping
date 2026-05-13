import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { useCart } from '../contexts/CartContext';

type CheckoutStep = 'information' | 'shipping' | 'payment' | 'confirmation';

const Checkout: React.FC = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('information');
  const [orderComplete, setOrderComplete] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateStep = (step: CheckoutStep): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (step === 'information') {
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State/Province is required';
      if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP/Postal code is required';
    } else if (step === 'payment') {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      if (!formData.cardName.trim()) newErrors.cardName = 'Name on card is required';
      if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
      if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 'information' && validateStep('information')) {
      setCurrentStep('shipping');
    } else if (currentStep === 'shipping') {
      setCurrentStep('payment');
    } else if (currentStep === 'payment' && validateStep('payment')) {
      setCurrentStep('confirmation');
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 'shipping') {
      setCurrentStep('information');
    } else if (currentStep === 'payment') {
      setCurrentStep('shipping');
    } else if (currentStep === 'confirmation') {
      setCurrentStep('payment');
    }
  };

  const handleCompleteOrder = () => {
    // Here you would submit the order to your backend
    setOrderComplete(true);
    clearCart();
    
    // Redirect to confirmation page after 3 seconds
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  // Calculate the final total with shipping
  const finalTotal = total >= 50 ? total : total + 4.99;

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Thank you for your order!</h1>
        <p className="text-gray-600 mb-8">
          Your order has been placed successfully. You will receive an email confirmation shortly.
        </p>
        <Link to="/">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/cart" className="inline-flex items-center text-primary-600 hover:text-primary-800">
          <ArrowLeft size={16} className="mr-1" />
          Back to Cart
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className={`flex flex-col items-center ${currentStep === 'information' ? 'text-primary-900' : (currentStep === 'shipping' || currentStep === 'payment' || currentStep === 'confirmation') ? 'text-green-600' : 'text-gray-400'}`}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === 'information' ? 'border-2 border-primary-900' : (currentStep === 'shipping' || currentStep === 'payment' || currentStep === 'confirmation') ? 'bg-green-600 text-white' : 'border-2 border-gray-400'}`}>
                  1
                </div>
                <span className="mt-1 text-xs">Information</span>
              </div>
              <div className={`flex-1 border-t-2 ${(currentStep === 'shipping' || currentStep === 'payment' || currentStep === 'confirmation') ? 'border-green-600' : 'border-gray-300'}`}></div>
              <div className={`flex flex-col items-center ${currentStep === 'shipping' ? 'text-primary-900' : (currentStep === 'payment' || currentStep === 'confirmation') ? 'text-green-600' : 'text-gray-400'}`}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === 'shipping' ? 'border-2 border-primary-900' : (currentStep === 'payment' || currentStep === 'confirmation') ? 'bg-green-600 text-white' : 'border-2 border-gray-400'}`}>
                  2
                </div>
                <span className="mt-1 text-xs">Shipping</span>
              </div>
              <div className={`flex-1 border-t-2 ${(currentStep === 'payment' || currentStep === 'confirmation') ? 'border-green-600' : 'border-gray-300'}`}></div>
              <div className={`flex flex-col items-center ${currentStep === 'payment' ? 'text-primary-900' : currentStep === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === 'payment' ? 'border-2 border-primary-900' : currentStep === 'confirmation' ? 'bg-green-600 text-white' : 'border-2 border-gray-400'}`}>
                  3
                </div>
                <span className="mt-1 text-xs">Payment</span>
              </div>
              <div className={`flex-1 border-t-2 ${currentStep === 'confirmation' ? 'border-green-600' : 'border-gray-300'}`}></div>
              <div className={`flex flex-col items-center ${currentStep === 'confirmation' ? 'text-primary-900' : 'text-gray-400'}`}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === 'confirmation' ? 'border-2 border-primary-900' : 'border-2 border-gray-400'}`}>
                  4
                </div>
                <span className="mt-1 text-xs">Confirmation</span>
              </div>
            </div>
          </div>

          {/* Information Step */}
          {currentStep === 'information' && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Contact Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={`input ${errors.firstName ? 'border-red-500' : ''}`}
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={`input ${errors.lastName ? 'border-red-500' : ''}`}
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`input ${errors.email ? 'border-red-500' : ''}`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`input ${errors.address ? 'border-red-500' : ''}`}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`input ${errors.city ? 'border-red-500' : ''}`}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                    State/Province *
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={`input ${errors.state ? 'border-red-500' : ''}`}
                  />
                  {errors.state && (
                    <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP/Postal Code *
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className={`input ${errors.zipCode ? 'border-red-500' : ''}`}
                  />
                  {errors.zipCode && (
                    <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-8 flex justify-end">
                <Button
                  variant="primary"
                  onClick={handleNextStep}
                >
                  Continue to Shipping
                </Button>
              </div>
            </div>
          )}

          {/* Shipping Step */}
          {currentStep === 'shipping' && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Shipping Method</h2>
              
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4 flex items-center">
                  <input
                    type="radio"
                    id="standard"
                    name="shipping"
                    value="standard"
                    className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                    defaultChecked
                  />
                  <label htmlFor="standard" className="ml-3 flex flex-1 justify-between">
                    <span className="font-medium text-gray-900">Standard Shipping</span>
                    <span>
                      {total >= 50 ? (
                        <span className="font-medium text-green-600">Free</span>
                      ) : (
                        <span>$4.99</span>
                      )}
                    </span>
                  </label>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4 flex items-center">
                  <input
                    type="radio"
                    id="express"
                    name="shipping"
                    value="express"
                    className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                  />
                  <label htmlFor="express" className="ml-3 flex flex-1 justify-between">
                    <span className="font-medium text-gray-900">Express Shipping (2-3 business days)</span>
                    <span>$9.99</span>
                  </label>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4 flex items-center">
                  <input
                    type="radio"
                    id="nextDay"
                    name="shipping"
                    value="nextDay"
                    className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                  />
                  <label htmlFor="nextDay" className="ml-3 flex flex-1 justify-between">
                    <span className="font-medium text-gray-900">Next Day Delivery</span>
                    <span>$14.99</span>
                  </label>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <Button
                  variant="secondary"
                  onClick={handlePrevStep}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  onClick={handleNextStep}
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {/* Payment Step */}
          {currentStep === 'payment' && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Payment Information</h2>
              
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <CreditCard size={24} className="text-gray-600" />
                  <span className="font-medium">Credit Card</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number *
                    </label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className={`input ${errors.cardNumber ? 'border-red-500' : ''}`}
                    />
                    {errors.cardNumber && (
                      <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>
                    )}
                  </div>
                  
                  <div className="md:col-span-2">
                    <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-1">
                      Name on Card *
                    </label>
                    <input
                      type="text"
                      id="cardName"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className={`input ${errors.cardName ? 'border-red-500' : ''}`}
                    />
                    {errors.cardName && (
                      <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date *
                    </label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      className={`input ${errors.expiryDate ? 'border-red-500' : ''}`}
                    />
                    {errors.expiryDate && (
                      <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                      CVV *
                    </label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className={`input ${errors.cvv ? 'border-red-500' : ''}`}
                    />
                    {errors.cvv && (
                      <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <Button
                  variant="secondary"
                  onClick={handlePrevStep}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  onClick={handleNextStep}
                >
                  Review Order
                </Button>
              </div>
            </div>
          )}

          {/* Confirmation Step */}
          {currentStep === 'confirmation' && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Order Review</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Contact Information</h3>
                  <p className="text-gray-700">{formData.firstName} {formData.lastName}</p>
                  <p className="text-gray-700">{formData.email}</p>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-medium mb-2">Shipping Address</h3>
                  <p className="text-gray-700">{formData.address}</p>
                  <p className="text-gray-700">{formData.city}, {formData.state} {formData.zipCode}</p>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-medium mb-2">Payment Method</h3>
                  <p className="text-gray-700">Credit Card (**** **** **** {formData.cardNumber.slice(-4)})</p>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-medium mb-2">Items</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={`${item.id}-${item.size}`} className="flex justify-between">
                        <div className="flex items-center">
                          <div className="h-16 w-16 flex-shrink-0 rounded-md overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-sm text-gray-500">Size: {item.size} | Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-sm font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <Button
                  variant="secondary"
                  onClick={handlePrevStep}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  onClick={handleCompleteOrder}
                >
                  Complete Order
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 lg:mt-0 lg:col-span-4">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h2 className="text-lg font-bold mb-6">Order Summary</h2>
            
            <div className="max-h-80 overflow-y-auto mb-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex py-3 border-b border-gray-200 last:border-b-0">
                  <div className="h-16 w-16 flex-shrink-0 rounded-md overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div className="flex justify-between text-sm font-medium text-gray-900">
                      <h3 className="pr-2">{item.name}</h3>
                      <p className="whitespace-nowrap">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="mt-1 flex justify-between text-sm text-gray-500">
                      <p>Size: {item.size}</p>
                      <p>Qty: {item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${total.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {total >= 50 ? 'Free' : '$4.99'}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4 flex justify-between font-bold">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;