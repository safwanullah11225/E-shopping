import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { User, Package, Heart, CreditCard, Settings, LogOut } from 'lucide-react';
import Button from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';

// Account sub-pages
const Profile: React.FC = () => {
  const { user } = useAuth();
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-start">
          <div className="mr-6 h-20 w-20 overflow-hidden rounded-full bg-gray-200">
            <User size={80} className="text-gray-500" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{user?.name || 'User'}</h3>
            <p className="text-gray-600">{user?.email}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                defaultValue={user?.name || ''}
                className="input"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                defaultValue={user?.email || ''}
                className="input"
                disabled
              />
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="input"
              />
            </div>
            
            <div>
              <label htmlFor="birthdate" className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                id="birthdate"
                name="birthdate"
                className="input"
              />
            </div>
          </div>
          
          <h3 className="text-lg font-semibold mb-4">Change Password</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                className="input"
              />
            </div>
            
            <div className="col-span-1 md:col-span-2">
              <div className="h-0 md:h-7"></div>
            </div>
            
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                className="input"
              />
            </div>
            
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="input"
              />
            </div>
          </div>
          
          <div>
            <Button variant="primary" type="submit">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Orders: React.FC = () => {
  // Mock orders data
  const orders = [
    {
      id: 'ORD1234567',
      date: '2023-10-15',
      status: 'Delivered',
      total: 429.98,
      items: [
        {
          id: '1',
          name: 'Adidas Predator Elite FG',
          price: 249.99,
          quantity: 1,
          size: '9',
          image: 'https://images.pexels.com/photos/6540980/pexels-photo-6540980.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
          id: '5',
          name: 'Adidas Training Jersey',
          price: 59.99,
          quantity: 3,
          size: 'M',
          image: 'https://images.pexels.com/photos/6311642/pexels-photo-6311642.jpeg?auto=compress&cs=tinysrgb&w=600'
        }
      ]
    },
    {
      id: 'ORD7654321',
      date: '2023-09-28',
      status: 'Processing',
      total: 199.99,
      items: [
        {
          id: '3',
          name: 'Adidas Copa Pure+ FG',
          price: 199.99,
          quantity: 1,
          size: '10',
          image: 'https://images.pexels.com/photos/5730956/pexels-photo-5730956.jpeg?auto=compress&cs=tinysrgb&w=600'
        }
      ]
    }
  ];
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      
      {orders.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
          <Package size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium mb-2">No orders yet</h3>
          <p className="text-gray-600 mb-4">Once you place an order, it will appear here.</p>
          <Link to="/products">
            <Button variant="primary">Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex flex-col md:flex-row justify-between mb-4 pb-4 border-b border-gray-200">
                <div>
                  <div className="flex items-center mb-2">
                    <h3 className="text-lg font-semibold mr-3">Order {order.id}</h3>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      order.status === 'Delivered'
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'Processing'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Placed on {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="mt-2 md:mt-0">
                  <p className="text-gray-600 text-sm">
                    Total: <span className="font-semibold text-primary-900">${order.total.toFixed(2)}</span>
                  </p>
                  <div className="mt-2 flex space-x-2">
                    <button className="text-sm text-primary-600 hover:text-primary-800">
                      View Order
                    </button>
                    <button className="text-sm text-primary-600 hover:text-primary-800">
                      Track Shipment
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={`${order.id}-${item.id}-${item.size}`} className="flex">
                    <div className="h-20 w-20 flex-shrink-0 rounded-md overflow-hidden">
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
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Button variant="secondary" size="sm">
                  Order Again
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Wishlist: React.FC = () => {
  // Mock wishlist data
  const wishlistItems = [
    {
      _id: '2',
      name: 'Adidas X Speedportal+ FG',
      price: 179.99,
      originalPrice: 219.99,
      discount: 18,
      image: 'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'boots'
    },
    {
      _id: '7',
      name: 'Adidas Soccer Ball',
      price: 29.99,
      image: 'https://images.pexels.com/photos/3448250/pexels-photo-3448250.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'equipment'
    }
  ];
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Wishlist</h2>
      
      {wishlistItems.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
          <Heart size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium mb-2">Your wishlist is empty</h3>
          <p className="text-gray-600 mb-4">Save your favorite items to shop them later.</p>
          <Link to="/products">
            <Button variant="primary">Discover Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((item) => (
            <div key={item._id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-square object-cover"
                />
                <button className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow hover:bg-gray-100">
                  <Heart size={18} className="text-accent-600" fill="currentColor" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-medium text-primary-900 mb-1">
                  {item.name}
                </h3>
                <div className="flex items-end mb-4">
                  <span className="text-lg font-bold text-primary-900">
                    ${item.price.toFixed(2)}
                  </span>
                  
                  {item.originalPrice && item.originalPrice > item.price && (
                    <>
                      <span className="ml-2 text-sm text-gray-500 line-through">
                        ${item.originalPrice.toFixed(2)}
                      </span>
                      <span className="ml-2 text-sm text-accent-600 font-semibold">
                        Save {item.discount}%
                      </span>
                    </>
                  )}
                </div>
                <Link to={`/product/${item._id}`}>
                  <Button variant="primary" fullWidth>
                    View Product
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Account: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();
  const currentPath = location.pathname;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>
      
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <nav className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6 lg:mb-0">
            <ul>
              <li>
                <Link
                  to="/account"
                  className={`flex items-center px-4 py-3 border-l-4 ${
                    currentPath === '/account'
                      ? 'border-accent-600 bg-accent-50 text-accent-600'
                      : 'border-transparent hover:bg-gray-50 hover:text-primary-900'
                  }`}
                >
                  <User size={20} className="mr-3" />
                  <span>Profile</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/account/orders"
                  className={`flex items-center px-4 py-3 border-l-4 ${
                    currentPath.includes('/account/orders')
                      ? 'border-accent-600 bg-accent-50 text-accent-600'
                      : 'border-transparent hover:bg-gray-50 hover:text-primary-900'
                  }`}
                >
                  <Package size={20} className="mr-3" />
                  <span>Orders</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/account/wishlist"
                  className={`flex items-center px-4 py-3 border-l-4 ${
                    currentPath.includes('/account/wishlist')
                      ? 'border-accent-600 bg-accent-50 text-accent-600'
                      : 'border-transparent hover:bg-gray-50 hover:text-primary-900'
                  }`}
                >
                  <Heart size={20} className="mr-3" />
                  <span>Wishlist</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/account/payment"
                  className={`flex items-center px-4 py-3 border-l-4 ${
                    currentPath.includes('/account/payment')
                      ? 'border-accent-600 bg-accent-50 text-accent-600'
                      : 'border-transparent hover:bg-gray-50 hover:text-primary-900'
                  }`}
                >
                  <CreditCard size={20} className="mr-3" />
                  <span>Payment Methods</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/account/settings"
                  className={`flex items-center px-4 py-3 border-l-4 ${
                    currentPath.includes('/account/settings')
                      ? 'border-accent-600 bg-accent-50 text-accent-600'
                      : 'border-transparent hover:bg-gray-50 hover:text-primary-900'
                  }`}
                >
                  <Settings size={20} className="mr-3" />
                  <span>Settings</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={logout}
                  className="flex w-full items-center px-4 py-3 border-l-4 border-transparent hover:bg-gray-50 hover:text-primary-900"
                >
                  <LogOut size={20} className="mr-3" />
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
        
        <div className="lg:col-span-9">
          <Routes>
            <Route index element={<Profile />} />
            <Route path="orders" element={<Orders />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="*" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Account;