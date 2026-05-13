import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const { itemsCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Football Boots', path: '/products' },
    { name: 'Clothing', path: '/products?category=clothing' },
    { name: 'Equipment', path: '/products?category=equipment' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent lg:bg-black/80 text-white'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between md:h-20">
          <div className="flex items-center">
            <button
              className="mr-2 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={isScrolled ? 'text-primary-900' : 'text-white'} />
              ) : (
                <Menu className={isScrolled ? 'text-primary-900' : 'text-white'} />
              )}
            </button>
            
            <Link to="/" className="flex items-center">
              <span className={`text-xl font-bold ${isScrolled ? 'text-primary-900' : 'text-white'}`}>
                ProSport
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex space-x-8">
              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `font-medium transition-colors ${
                        isActive
                          ? 'text-accent-500'
                          : isScrolled
                          ? 'text-primary-900 hover:text-accent-600'
                          : 'text-white hover:text-accent-300'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`rounded-full p-2 transition-colors ${
                isScrolled ? 'text-primary-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <Search size={20} />
            </button>

            <Link
              to="/cart"
              className={`relative rounded-full p-2 transition-colors ${
                isScrolled ? 'text-primary-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <ShoppingCart size={20} />
              {itemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white">
                  {itemsCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <Link
                  to="/account"
                  className={`rounded-full p-2 transition-colors ${
                    isScrolled ? 'text-primary-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <User size={20} />
                </Link>
                <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link
                    to="/account"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className={`rounded-full p-2 transition-colors ${
                  isScrolled ? 'text-primary-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
                }`}
              >
                <User size={20} />
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 w-full bg-white shadow-md lg:hidden">
            <nav className="container mx-auto px-4 py-3">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `block py-2 font-medium ${
                          isActive
                            ? 'text-accent-600'
                            : 'text-primary-900 hover:text-accent-600'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="absolute top-full left-0 w-full bg-white p-4 shadow-md">
          <div className="container mx-auto flex items-center">
            <input
              type="text"
              placeholder="Search for products..."
              className="input flex-grow"
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="ml-2 p-2 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;