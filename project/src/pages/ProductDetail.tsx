import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, ArrowLeft, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import { useCart } from '../contexts/CartContext';
import { ProductType } from '../components/ui/ProductCard';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  
  // This would normally fetch from an API
  useEffect(() => {
    // Simulating API call
    setLoading(true);
    
    // Mock data - would be replaced with actual API call
    const mockProducts: ProductType[] = [
      {
        _id: '1',
        name: 'Adidas Predator Elite FG',
        price: 249.99,
        image: 'https://images.pexels.com/photos/6540980/pexels-photo-6540980.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'boots',
        isNew: true
      },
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
        _id: '3',
        name: 'Adidas Copa Pure+ FG',
        price: 199.99,
        image: 'https://images.pexels.com/photos/5730956/pexels-photo-5730956.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'boots'
      },
      {
        _id: '4',
        name: 'Adidas Gamemode Knit FG',
        price: 129.99,
        originalPrice: 159.99,
        discount: 19,
        image: 'https://images.pexels.com/photos/13591748/pexels-photo-13591748.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'boots'
      }
    ];
    
    setTimeout(() => {
      const foundProduct = mockProducts.find(p => p._id === id) || null;
      setProduct(foundProduct);
      setLoading(false);
    }, 500);
  }, [id]);
  
  const availableSizes = ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'];
  
  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size');
      return;
    }
    
    if (product) {
      addItem({
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity
      });
      
      navigate('/cart');
    }
  };
  
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-screen">
        <div className="h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <p className="mb-4">Sorry, the product you're looking for doesn't exist.</p>
        <Link to="/products">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    );
  }
  
  const hasDiscount = !!product.originalPrice && product.originalPrice > product.price;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/products" className="inline-flex items-center text-primary-600 hover:text-primary-800">
          <ArrowLeft size={16} className="mr-1" />
          Back to Products
        </Link>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
        
        {/* Product Info */}
        <div>
          {product.isNew && (
            <div className="inline-block bg-primary-900 text-white text-xs uppercase tracking-wide px-3 py-1 rounded-sm mb-3">
              New
            </div>
          )}
          
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          
          <div className="flex items-center mb-4">
            <div className="flex text-accent-500 mr-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span className="text-gray-600 text-sm">(24 Reviews)</span>
          </div>
          
          <div className="flex items-end mb-6">
            <span className="text-2xl font-bold text-primary-900">
              ${product.price.toFixed(2)}
            </span>
            
            {hasDiscount && (
              <>
                <span className="ml-3 text-lg text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="ml-2 text-sm text-accent-600 font-semibold">
                  Save {product.discount}%
                </span>
              </>
            )}
          </div>
          
          <div className="mb-6">
            <h3 className="text-md font-semibold mb-2">Description</h3>
            <p className="text-gray-700">
              Take your game to the next level with the {product.name}. Designed for precision, comfort and 
              control, these boots feature innovative technology to enhance your performance on the pitch.
              Lightweight construction combined with responsive cushioning provides optimal 
              stability and agility.
            </p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-md font-semibold mb-2">Select Size</h3>
            {error && <p className="text-accent-600 text-sm mb-2">{error}</p>}
            <div className="grid grid-cols-4 gap-2">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  className={`py-2 border ${
                    selectedSize === size
                      ? 'border-primary-900 bg-primary-900 text-white'
                      : 'border-gray-300 hover:border-primary-900'
                  } rounded-md text-sm font-medium transition-colors`}
                  onClick={() => {
                    setSelectedSize(size);
                    setError('');
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-md font-semibold mb-2">Quantity</h3>
            <div className="flex items-center border border-gray-300 rounded-md w-32">
              <button
                className="px-3 py-2 text-gray-600 hover:text-gray-900"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full text-center border-0 focus:ring-0"
                min="1"
              />
              <button
                className="px-3 py-2 text-gray-600 hover:text-gray-900"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={handleAddToCart}
              className="flex-grow sm:flex-grow-0"
            >
              <ShoppingCart size={20} className="mr-2" />
              Add to Cart
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="flex-grow sm:flex-grow-0"
            >
              <Heart size={20} className="mr-2" />
              Add to Wishlist
            </Button>
          </div>
          
          <div className="mt-8 border-t border-gray-200 pt-6">
            <div className="flex gap-8 text-sm text-gray-600">
              <div>
                <p className="font-semibold">Free Delivery</p>
                <p>On orders over $50</p>
              </div>
              <div>
                <p className="font-semibold">Easy Returns</p>
                <p>60-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Product Details Tabs */}
      <div className="mt-16 border-t border-gray-200">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          <button className="px-6 py-4 border-b-2 border-primary-600 text-primary-900 font-medium">
            Details
          </button>
          <button className="px-6 py-4 text-gray-500 hover:text-primary-900 font-medium">
            Reviews (24)
          </button>
          <button className="px-6 py-4 text-gray-500 hover:text-primary-900 font-medium">
            Size Guide
          </button>
          <button className="px-6 py-4 text-gray-500 hover:text-primary-900 font-medium">
            Delivery & Returns
          </button>
        </div>
        
        <div className="py-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Product Details</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Engineered with Adidas Primeknit upper for superior fit</li>
                <li>Lightweight construction reduces fatigue during matches</li>
                <li>Firm ground (FG) studs for natural grass pitches</li>
                <li>Responsive cushioning for optimal comfort</li>
                <li>Designed for precision control and powerful strikes</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Features</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Upper Material: Primeknit</li>
                <li>Outsole: Firm Ground (FG)</li>
                <li>Closure: Lace-up</li>
                <li>Weight: 7.5 oz</li>
                <li>Color: Core Black / White / Solar Red</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;